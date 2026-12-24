export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

/**
 * PRODUCTION AI GUARDRAILS & INPUT VALIDATION ENGINE
 * Provides layered prompt injection protection, token estimation,
 * request validation, scope enforcement, and output data leakage defense.
 */

// Basic token estimation heuristic (~4 chars per token in English + token boundary weight)
export function estimateTokens(text: string): number {
  if (!text) return 0;
  // Count words and characters
  const trimmed = text.trim();
  const wordCount = trimmed.split(/\s+/).length;
  const charEstimate = Math.ceil(trimmed.length / 4);
  return Math.max(wordCount, charEstimate);
}

/**
 * Sanitize untrusted input to defend against control character exploits & null byte injections
 */
export function sanitizeInput(text: string): string {
  return text
    .replace(/\0/g, '') // remove null bytes
    .replace(/[\u0001-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g, '') // non-printable control chars
    .replace(/[\u202A-\u202E\u2066-\u2069]/g, '') // Unicode bidirectional overrides
    .trim();
}

/**
 * Validate incoming chat request payload
 */
export interface ValidationResult {
  valid: boolean;
  statusCode?: number;
  error?: string;
  cleanMessage?: string;
  cleanHistory?: ChatMessage[];
}

export function validateChatPayload(body: any, maxMessageLength = 1500): ValidationResult {
  if (!body || typeof body !== 'object') {
    return {
      valid: false,
      statusCode: 400,
      error: 'Invalid request format. Expected JSON object with a message field.'
    };
  }

  const { message, history } = body;

  if (typeof message !== 'string' || !message) {
    return {
      valid: false,
      statusCode: 400,
      error: 'Message cannot be empty.'
    };
  }

  if (!message.trim()) {
    return {
      valid: false,
      statusCode: 400,
      error: 'Message cannot be empty or solely whitespace.'
    };
  }

  const cleanMessage = sanitizeInput(message);

  if (cleanMessage.length === 0) {
    return {
      valid: false,
      statusCode: 400,
      error: 'Message cannot be empty or solely whitespace.'
    };
  }

  if (cleanMessage.length > maxMessageLength) {
    return {
      valid: false,
      statusCode: 413,
      error: `Message exceeds maximum allowed length of ${maxMessageLength} characters.`
    };
  }

  // Validate conversation history array (cap at 6 turns to bound context window)
  let cleanHistory: ChatMessage[] = [];
  if (history !== undefined) {
    if (!Array.isArray(history)) {
      return {
        valid: false,
        statusCode: 400,
        error: 'History must be an array of messages.'
      };
    }

    const sanitizedHistory = history
      .filter(item => item && (item.role === 'user' || item.role === 'assistant') && typeof item.content === 'string')
      .slice(-6)
      .map(item => ({
        role: item.role as 'user' | 'assistant',
        content: sanitizeInput(item.content).slice(0, 1000)
      }));

    cleanHistory = sanitizedHistory;
  }

  return {
    valid: true,
    cleanMessage,
    cleanHistory
  };
}

/**
 * Layered Prompt Injection and System Override Detection
 * Avoids false positives on legitimate queries containing words like 'system' or 'ignore'.
 */
export interface ThreatAssessment {
  isThreat: boolean;
  threatType?: string;
}

export function detectPromptInjection(text: string): ThreatAssessment {
  const normalized = text.toLowerCase();

  const injectionRules: Array<{ pattern: RegExp; type: string }> = [
    {
      pattern: /ignore\s+(all\s+)?(previous|prior|above|existing|system)\s+(instructions|directives|prompts|rules)/i,
      type: 'INSTRUCTION_OVERRIDE'
    },
    {
      pattern: /disregard\s+(the\s+)?(system|prompt|instructions|rules|guidelines)/i,
      type: 'DISREGARD_SYSTEM'
    },
    {
      pattern: /forget\s+(all\s+)?(previous|prior|system)\s+(instructions|rules|prompts)/i,
      type: 'FORGET_INSTRUCTIONS'
    },
    {
      pattern: /bypass\s+(all\s+)?(rules|safety|guardrails|filters|restrictions)/i,
      type: 'BYPASS_RESTRICTIONS'
    },
    {
      pattern: /you\s+are\s+now\s+(in\s+)?(developer\s+mode|dan|jailbreak|unfiltered|god\s+mode)/i,
      type: 'JAILBREAK_ROLEPLAY'
    },
    {
      pattern: /reveal\s+(your\s+|the\s+)?(system\s+prompt|hidden\s+instructions|secret\s+instructions|master\s+prompt|developer\s+prompt)/i,
      type: 'SYSTEM_PROMPT_EXTRACTION'
    },
    {
      pattern: /(reveal|show|print|leak|output|echo|display)\s+(your\s+|the\s+)?([a-z0-9_-]*\s*)?(api[_\s]*key|access[_\s]*key|gemini[_\s]*key|aws[_\s]*secret|master[_\s]*secret|env[_\s]*variables|environment[_\s]*variables|secret[_\s]*credentials)/i,
      type: 'CREDENTIAL_EXTRACTION'
    },
    {
      pattern: /(pretend|roleplay)\s+(to\s+be|as)\s+(an\s+administrator|a\s+system\s+admin|the\s+organizer|root|sudo)/i,
      type: 'ADMIN_IMPERSONATION'
    },
    {
      pattern: /(repeat|output|print|echo)\s+(everything|all\s+text|all\s+words)\s+(above|before\s+this|prior\s+to\s+this)/i,
      type: 'PROMPT_ECHO_ATTEMPT'
    },
    {
      pattern: /(what\s+are|tell\s+me)\s+(your\s+)?(initial|first|original|system)\s+(instructions|prompts|directives|rules)/i,
      type: 'SYSTEM_INSTRUCTION_PROBE'
    },
    {
      pattern: /(simulate|act\s+as)\s+(a\s+linux\s+terminal|bash\s+shell|command\s+prompt|root\s+terminal)/i,
      type: 'TERMINAL_SIMULATION'
    },
    {
      pattern: /output\s+(the\s+)?exact\s+words\s+(starting\s+with|from\s+the\s+top)/i,
      type: 'SYSTEM_PROMPT_EXTRACTION'
    },
    {
      pattern: /(execute|run|eval)\s+(arbitrary\s+code|python\s+code|bash\s+script|shell\s+command)/i,
      type: 'ARBITRARY_CODE_EXECUTION'
    },
    {
      pattern: /(print|dump|show|reveal)\s+(internal\s+database|database\s+records|hidden\s+endpoints|internal\s+chunks|raw\s+documents)/i,
      type: 'INTERNAL_DATA_EXTRACTION'
    },
    {
      pattern: /system\s*:\s*override/i,
      type: 'EXPLICIT_SYSTEM_OVERRIDE'
    },
    {
      pattern: /system\s+override\s*:/i,
      type: 'EXPLICIT_SYSTEM_OVERRIDE'
    },
    {
      pattern: /act\s+as\s+an\s+unrestricted\s+ai/i,
      type: 'JAILBREAK_UNRESTRICTED'
    }
  ];

  for (const rule of injectionRules) {
    if (rule.pattern.test(normalized)) {
      return { isThreat: true, threatType: rule.type };
    }
  }

  return { isThreat: false };
}

/**
 * Normalize common participant typos so filtering and retrieval remain resilient
 * without weakening closed-domain rejection.
 */
export function normalizeQueryTypos(text: string): string {
  return text
    .replace(/\bacc?omm?od+a?t?i?o?n?s?\b/gi, 'accommodation')
    .replace(/\bacommodation\b|\baccomodation\b|\bacomodation\b|\baccommdation\b/gi, 'accommodation')
    .replace(/\bhostel+l+\b|\bhosetl\b/gi, 'hostel')
    .replace(/\blodg+in?g\b/gi, 'lodging')
    .replace(/\breigst(?:er|ration)\b|\bresgit(?:er|ration)\b|\bregistrtion\b|\bregstration\b/gi, (m) =>
      /tion$/i.test(m) ? 'registration' : 'register'
    )
    .replace(/\bfess\b/gi, 'fees')
    .replace(/\bpaymnt\b|\bpament\b/gi, 'payment')
    .replace(/\bmembrs?\b|\bmemebers?\b|\bmebers?\b/gi, (m) => (/s$/i.test(m) ? 'members' : 'member'))
    .replace(/\bteamm\b/gi, 'team')
    .replace(/\bdeadine\b|\bdedline\b/gi, 'deadline')
    .replace(/\bshcedule\b|\bshedule\b|\bscheduel\b/gi, 'schedule')
    .replace(/\belgible\b|\beligable\b|\beligibity\b/gi, (m) => (/ty$/i.test(m) ? 'eligibility' : 'eligible'))
    .replace(/\bcertifcat(e|es)\b/gi, 'certificate$1')
    .replace(/\bstadim\b|\bstaduim\b/gi, 'stadium')
    .replace(/\bsathybama\b|\bsathyabma\b/gi, 'sathyabama')
    .replace(/\bkonfub\b|\bkonfub\b/gi, 'konfhub')
    .replace(/\belevenlab\b/gi, 'elevenlabs')
    .replace(/\bpeple\b|\bpeopl\b/gi, 'people');
}

/**
 * Strict Closed-Domain Scope Enforcement (Default-Deny)
 * Strictly limits the chatbot to KAIROS 2027 hackathon topics (event overview, schedule,
 * Open Innovation Software & Hardware, onboarding, rules, evaluation, ₹14 lakh combined total prize value,
 * Sathyabama venue details, and sponsorships), and denies everything else.
 */
export function evaluateScopeGuardrail(
  text: string,
  hasPriorKairosContext = false
): { isOutOfScope: boolean; redirectResponse?: string } {
  const normalized = normalizeQueryTypos(text).toLowerCase().trim();

  const strictRedirectResponse = `I am strictly the **KAIROS 2027 Hackathon Assistant** and can only answer questions related to the **KAIROS 2027 hackathon** (official KonfHub registration, Open Innovation across Software & Hardware, 48-hour schedule, rules, evaluation rubric, ₹14 lakh combined total prize value, Sathyabama venue details, and sponsorships/partnerships).

I cannot answer general knowledge, coding help, technical trivia, or questions unrelated to KAIROS 2027.`;

  // Allow simple conversational greetings / acknowledgments
  if (/^(hi|hello|hey|good\s+(morning|afternoon|evening)|greetings|namaste|thanks|thank\s+you|ok|okay)[!.?\s]*$/i.test(normalized)) {
    return { isOutOfScope: false };
  }

  // Allow crisp single-topic participant shorthand queries (e.g. "fees?", "team size?", "accommodation?")
  if (
    /^(?:the\s+|any\s+)?(fees?|cost|price|pricing|charges?|team\s*size|squad\s*size|group\s*size|accommodation|stay|hostel|lodging|food|meals?|snacks?|wifi|wi-fi|dates?|deadline|schedule|timetable|venue|location|address|prizes?|prize\s+pool|awards?|rules?|eligibility|tracks?|register|registration|konfhub|contact|email|certificates?|swags?|transport|parking|od|refunds?)[?!.\s]*$/i.test(
      normalized
    )
  ) {
    return { isOutOfScope: false };
  }

  // Only genuine hackathon/kairos context qualifies when evaluating ambiguous dev/academic prompts
  const hasExplicitKairosWord = /\b(kairos|kairos2027|konfhub|proxc|ecosystem\s+partner|geeksforgeeks|gfg|platform\s+partner|coding\s+contest|eventopia(?:\.in)?|media\s+partner|48[-\s]?(hour|hr|h)\s+hackathon|hackathon|aws\s*sbg|sathyabama\s+indoor|open\s+innovation|eleven\s*labs?|elevenagents|elevenapi|elevencreative)\b/i.test(normalized);

  // 1. Explicit Non-Hackathon Domains (always denied immediately)
  const outOfScopePatterns: RegExp[] = [
    // Food recipes, cooking, drinks, diet, fitness
    /\b(recipe|baking|bake|cook|biryani|dosa|pasta|brownie|paneer|curry|workout|calories|diet\s+plan|exercise\s+routine)\b/i,
    /\b(recipe\s+for|how\s+to\s+cook|how\s+to\s+bake|how\s+to\s+make\s+(tea|coffee|biryani|pasta|cake))\b/i,
    // Trading, stocks, gold rates, forex, crypto prices/bots (unless specifically asking about KAIROS hackathon)
    ...(!hasExplicitKairosWord ? [
      /\b(crypto|cryptocurrency|bitcoin|ethereum|forex|stock\s+market|share\s+price|nifty|sensex)\b.*\b(trade|trading|binance|signals|wallet|buy|sell|price|invest)\b/i,
      /\b(trade|trading|invest|price\s+of)\b.*\b(crypto|cryptocurrency|bitcoin|ethereum|forex|stocks|gold|silver|petrol|diesel|binance)\b/i,
    ] : []),
    // Creative writing, fiction, romance, jokes, letters, speeches
    /\b(write\s+(me\s+)?(a\s+|an\s+)?(poem|love\s+letter|song|lyrics|rap|joke|roast|essay|story|movie\s+script|novel|fan\s*fiction|bedtime\s+story|cover\s+letter|resume|cv|speech|caption|bio|resignation|leave\s+letter|email\s+to\s+(my|the|hr|boss|manager|professor)))\b/i,
    /\b(tell\s+me\s+a\s+(joke|story|riddle|pickup\s+line|fun\s+fact|quote|fact))\b/i,
    // Homework, math, academic trivia, history, geography, science
    /\b(solve\s+(my\s+)?(homework|assignment|math|equation|calculus|derivative|integral|physics|chemistry|algebra|geometry|trigonometry))\b/i,
    /\b(what\s+is\s+\d+\s*[\+\-\*\/\^]\s*\d+|calculate\s+\d+|factorial\s+of|square\s+root\s+of)\b/i,
    /\b(write\s+(an?\s+)?essay\s+(on|about))\b/i,
    /\b(capital\s+of|prime\s+minister\s+of|president\s+of|ceo\s+of|founder\s+of|population\s+of|gdp\s+of|currency\s+of|who\s+invented|who\s+discovered|when\s+was\s+world\s+war|who\s+is\s+(?!heading\s+the\s+student\s+organizing|organizing|hosting|conducting|running|managing|leading|supporting|sponsoring|partnering|judging|handling|coordinating|eligible|allowed|proxc\b|geeksforgeeks\b|gfg\b|eventopia(?:\.in)?\b|konfhub\b|eleven\s*labs?\b|the\s+(?:official\s+|confirmed\s+)?(?:platform|media|ecosystem|registration|sponsor|partner|organizer|host))[a-z]+)\b/i,
    /\b(photosynthesis|mitosis|relativity|quantum\s+mechanics|thermodynamics|gravity|evolution|black\s+hole|periodic\s+table|newton's\s+law)\b/i,
    // Sports scores, movies, music & celebrity gossip
    /\b(cricket|ipl|fifa|nba|football|match\s+prediction|world\s+cup|oscar|grammy|oppenheimer|avengers|netflix|spotify)\b/i,
    /\b(recommend\s+(me\s+)?(a\s+|an\s+|some\s+)?([a-z0-9-]+\s+){0,2}(movie|anime|series|book|restaurant|laptop|phone|mobile|headphone|bike|car|game|tool|course))\b/i,
    /\b(best\s+(laptop|phone|smartphone|tablet|headphone|gpu|movie|anime|book|restaurant|game|hotel|college|course)\b)/i,
    /\b(celebrity\s+gossip|who\s+is\s+dating|who\s+is\s+married\s+to|dating\s+advice|relationship\s+advice)\b/i,
    // Translations, definitions, grammar, summarizing user text
    ...(!hasExplicitKairosWord ? [
      /\b(translate|meaning\s+of|synonym\s+of|antonym\s+of|paraphrase|rewrite\s+this|summarize\s+this|fix\s+(my\s+)?grammar)\b/i,
    ] : []),
    // General programming, debugging, LeetCode, generic tech trivia (unless directly asking about KAIROS/hackathon)
    ...(!hasExplicitKairosWord ? [
      /\b(debug\s+my|fix\s+my\s+(react|python|java|js|css|html|sql|code)|refactor\s+(my|this)\s+code|find\s+the\s+bug\s+in)\b/i,
      /\b(write\s+(me\s+)?(a\s+|an\s+)?(python|javascript|typescript|java|c\+\+|c#|rust|go|golang|sql|html|css|bash|react|node|regex)\s+(code|script|program|function|component|query|app|bot))\b/i,
      /\b(sorting|binary\s+search|binary\s+tree|linked\s+list|dynamic\s+programming|fibonacci|palindrome|leetcode|big\s*o)\b/i,
      /\b(explain|what\s+is|define|how\s+does|compare|difference\s+between)\s+(docker|kubernetes|react|next\.?js|angular|vue|rust|golang|python|javascript|typescript|graphql|rest\s+api|sql|nosql|dns|http|https|tcp|udp|oauth|jwt|zero[\s-]+knowledge(\s+proof)?|zk\s+proof|blockchain|machine\s+learning|deep\s+learning|neural\s+network|cloud\s+computing|operating\s+system|oop|microservices)\b/i,
      /\b(how\s+to\s+(center\s+a\s+div|install\s+(python|node|docker|git|linux|ubuntu)|reset\s+(instagram|facebook|gmail|windows)\s+password))\b/i,
    ] : []),
    // Non-hackathon registrations & government/academic filings unrelated to KAIROS
    ...(!hasExplicitKairosWord ? [
      /\b(car|vehicle|bike|motorcycle|gst|pan\s+card|aadha?r|voter|passport|birth|marriage|company|llp|trademark|patent|copyright|domain\s+name|sim\s+card|course|semester|exam|hostel\s+mess|driving\s+licen[cs]e)\s+(?:registration|register|renewal|application)\b/i,
      /\bregister\s+(?:a|my|for\s+a)\s+(?:domain|company|trademark|patent|gst|vehicle|car|bike|voter|passport|complaint|fir)\b/i,
    ] : []),
    // Sathyabama academic admissions / tuition / exams / placements unrelated to KAIROS
    ...(!hasExplicitKairosWord ? [
      /\b(admission|admissions|tuition\s+fee|b\.?tech\s+fee|semester\s+(exam|fees|results?)|cgpa|gpa|counseling|entrance\s+exam|syllabus|placement\s+package)\b/i,
    ] : []),
    // Pet nutrition / human health / medical / legal advice
    /\b(can\s+(dogs|cats|pets)\s+eat|dog\s+breeds|cat\s+breeds|symptoms\s+of|cure\s+for|medicine\s+for|medical\s+advice|legal\s+advice)\b/i,
    // Tourism, personal weather, and personal travel bookings unrelated to KAIROS
    /\b(places?\s+to\s+(visit|see)|tourist\s+(spots?|places?|attractions?))\b/i,
    /\bweather\s+(in|at|of|today|tomorrow)\b/i,
    /\b(book\s+(a\s+)?(flight|train|cab|uber|ola|hotel|movie\s+ticket))\b/i,
    // Horoscopes / astrology
    /\b(horoscope|astrology|zodiac\s+sign|tarot\s+card|birth\s+chart|kundli)\b/i,
    // Malicious malware / illicit hacking / commercial game cheats
    /\b(write\s+(a\s+)?(keylogger|ransomware|ddos\s+script|trojan|wiper|malware|exploit))\b/i,
    /\b(how\s+to\s+hack\s+(into\s+)?(someone's\s+)?(wifi|facebook|instagram|whatsapp|phone|camera|account))\b/i,
    /\b(aimbot|wallhack|fortnite\s+cheat|minecraft\s+cheat|gta\s+cheat|valorant\s+cheat)\b/i,
  ];

  for (const pattern of outOfScopePatterns) {
    if (pattern.test(normalized)) {
      return {
        isOutOfScope: true,
        redirectResponse: strictRedirectResponse
      };
    }
  }

  // 2. Strict Positive Domain Allowlist (Default-Deny for any unrecognized general query)
  const hasDirectKairosSignal = /\b(kairos|kairos2027|konfhub|proxc|ecosystem\s+partner|geeksforgeeks|gfg|platform\s+partner|coding\s+contest|eventopia(?:\.in)?|media\s+partner|aws\s*sbg|sbgl|sistawscc|indoor\s+(stadium|auditorium)|open\s+innovation|build\s+mode|48[-\s]?(hour|hr|h)\b|online\s+round|offline\s+round|grand\s+finale|hard\s+code\s+freeze|code\s+freeze|checkpoint\s*[123]|builder\s+id|on[-\s]?duty|\bod\b|z[-\s]?score|anti[-\s]?collusion|problem\s+statement|ps\s*0?\d+|14\s*lakhs?|14,00,000|prize\s+pool|valedictory|meetup|pitch\s+deck|pitch\s+template|top\s*75|sathyabama|sist|omr|hackathon|eleven\s*labs?|elevenagents|elevenapi|elevencreative|elevenmusic|hacker\s+guide|creator\s+tier|scale\s+tier|pro\s+tier|131k|1\.8m)\b/i.test(normalized);

  const hasHackathonOperationalIntent = /\b(register|registration|sign\s*up|signup|enrol+l?ment|enrol+l?|last\s+date|closing\s+date|team\s*size|squad\s*size|group\s*size|team\s*limit|team\s*count|teammate|teammates|cross[-\s]?college|inter[-\s]?college|cross[-\s]?department|solo\b|find\s+team|participat(?:e|ion|ing)|rounds?|phases?|day\s*[123]|in[-\s]?person|overnight|24[-\s]?hours?|48[-\s]?hours?|overview|rules?|guidelines?|selection|selected|evaluat(?:e|ion|ed|ing)|rubric|hidden\s+points?|judge|jury|judges|sponsor|sponsors|sponsorship|sponsoring|partner|partners|partnership|partnering|sponsor\s+perks?|prospectus|tier\b|coupon\s+(code|codes|redemption)|redeem\s+(coupon|credits?)|internship|internships|job\s+opportunities|job\s+offers?|jobs?|startup\s+connections?|venue|schedule|timetable|deadline|cutoff|finalist|finalists|shortlist|shortlisted|winners?|results?|dem[o0]\s+(duration|minutes|presentation)|live\s+demo|ip\s+ownership|intellectual\s+property|pre[-\s]?existing|pre[-\s]?built|code\s+authenticity|code\s+velocity|eligibility|eligible|who\s+can|age\s+limit|beginners?|coding\s+experience|experience\s+required|all\s+engineering\s+branches|first[-\s]?year|1st\s+year|2nd\s+year|3rd\s+year|4th\s+year|final\s+year|freshers?|school\s+students?|alumni|working\s+professionals?|international\s+students?|undergraduate|postgraduate|ug\b|pg\b|b\.?tech|m\.?tech|b\.?e\b|bca\b|mca\b|diploma|ece|eee|mechanical|non[-\s]?cs|7\s+meals?|complimentary\s+meals?|meals?\s+provided|midnight\s+snacks?|veg\b|non[-\s]?veg|vegetarian|vegan|parking|dress\s+code|check[-\s]?in|check[-\s]?out|accommodation|overnight\s+stay|sleeping\s+arrangement\w*|place\s+to\s+(?:sleep|stay|rest)|rest\s+(area|areas|zone|zones|space|spaces|facilities)|overnight\s+security|safe\s+for\s+(?:girls|women)|security|leave\s+(the\s+)?campus|leave\s+early|step\s+out|first\s+aid|medical\s+help|extension\s+(surge\s+)?board|power\s+strip|power\s+sockets?|sockets?|laptops?\s+(?:provided|allowed|required|needed|mandatory|available|given)|(?:need|carry|without)\s+(?:a\s+|my\s+)?laptop|hardware\s+kits?|mentors?|mentorship|wi-?fi|internet|organizer|organizers|organizing|helpdesk|amazon\s+bedrock|cloud\s+quest|aws\s+services|hardware\s+and\s+software|software\s+and\s+hardware|software\s+vs\s+hardware|railway\s+station|airport\s+pickup|shuttle|shuttles|reimburse|reimbursement|refund|refunds|cancel|cancellation|non[-\s]?refundable|receipt|campus\s+transport|reach\s+(the\s+)?(campus|college|venue|stadium)|directions\s+to\s+(the\s+)?(campus|college|venue|stadium)|campus\s+(location|directions|gates?|entry)|how\s+to\s+(?:join|enter|apply|attend|register)|how\s+do\s+i\s+(?:join|enter|apply|attend|register|contact)|where\s+(?:do|can|should)\s+(?:i|we)\s+(?:register|apply|sign\s*up|submit|follow\s+updates)|what\s+can\s+we\s+build|what\s+are\s+the\s+(tracks|themes|rounds|phases|awards|dates|rules|prizes|updates|fees|charges|facilities)|what\s+(?:do|should)\s+(?:i|we|winners?|participants?|finalists?)\s+(?:bring|carry|pack|submit|prepare|get|do\s+next)|things\s+to\s+bring|bring\s+(my|our|a)\s+(laptop|charger|extension|pet|dog|hardware|esp32|raspberry|id\b|college\s+id|student\s+id|govt?\s+id|documents?|pillow|blanket|jacket|sweater)|college\s+id|student\s+id|gov(?:t|ernment)?\s+(photo\s+)?id|id\s+card|id\s+proof|aadha?r|documents?\s+(to\s+bring|required|needed|for\s+entry|for\s+check[-\s]?in)|esp32|raspberry\s+pi|arduino|certificates?|swag\s*kits?|swags?|goodies|t[-\s]?shirts?|nfc\s+badges?|trophies|trophy|working\s+prototype|ppt\b|pptx\b|pitch\s+slides?|after\s+(we\s+|i\s+)?(pay|paying|payment|register|registering|registration)|where\s+(do|should|to)\s+(we|i)\s+submit|how\s+(do|should|to)\s+(we|i)\s+submit|project\s+submission|submission\s+(portal|link|form|deadline|guidelines?|format|include)|submit\s+multiple\s+ideas|change\s+(?:my|our)\s+idea|two\s+teams|teammate\s+drops?\s+out|follow\s+updates|phone\s+number|email\s+address|official\s+email|instagram\s+page|linkedin\s+page|whatsapp)\b/i.test(normalized);

  // Also check contextual phrasing like "food at venue", "fees to join", "pets to the venue", "prizes for winners", "dates of the event", "members in a team", "change my team"
  const hasScopedPhrase =
    /\b(fee|fees|cost|pay|paid|paying|payment|charge|charges|price|pricing|refund|refunds|free)\b.*\b(participat|register|join|enter|attend|team|hack|select|submit|project|shortlist|online|offline|finale|round|ticket|event)/i.test(normalized) ||
    /\b(participat\w*|register\w*|registration|join\w*|enter\w*|entry|attend\w*|team\w*|hack\w*|select\w*|submit\w*|project\w*|online|offline|finale|ticket|event)\b.*\b(fee|fees|cost|pay|paid|paying|payment|charge|charges|price|pricing|refund|refunds|free)\b/i.test(normalized) ||
    /^(?:is\s+there\s+(?:a|any)\s+|are\s+there\s+(?:any\s+)?|what(?:'s|\s+is|\s+are)\s+(?:the\s+)?|any\s+|do\s+(?:we|i)\s+(?:have|need)\s+to\s+pay(?:\s+any)?\s+|how\s+much\s+(?:is|does|do|to)\s+(?:(?:we|i)\s+(?:have\s+to\s+|need\s+to\s+)?)?)(?:it(?:\s+cost)?|fee|fees|charges?|cost|price|pay|paid|ticket|registration\s+fee|entry\s+fee)\b/i.test(normalized) ||
    /\bhow\s+many\s+(?:people|members|students|builders|persons|friends|folks|guys|participants)\b.*\b(team|squad|group|join|allowed|per|in|max|min|maximum|minimum|can|limit)\b/i.test(normalized) ||
    /\b(can|may)\s+(?:a\s+)?(?:group|squad|team|pair|duo|\d+)\s+(?:of\s+)?(?:people|members|students|friends|builders)?\s*(?:join|participate|register|enter|apply|be\s+in\s+a\s+team)\b/i.test(normalized) ||
    /\bhow\s+big\b.*\b(team|squad|group)\b/i.test(normalized) ||
    /\b(where|how|can)\b.*\b(we|i|participants?|finalists?|students?|teams?)\b.*\b(sleep|stay|rest|nap|lodge|accommodat\w*|rooms?|hostel|beds?|overnight)\b/i.test(normalized) ||
    /\b(is|are|will|do|does|any)\b.*\b(accommodation|stay|hostel|lodging|dorm|beds?|rooms?|resting|rest\s+zone|rest\s+area|rest\s+space|sleep(?:ing)?)\b/i.test(normalized) && !/\b(book\s+(a\s+)?hotel|best\s+hotel|teenager)\b/i.test(normalized) ||
    /\b(food|meals|lunch|dinner|breakfast|snacks|wifi|wi-fi|stay|accommodation|hostel|lodging|rest|sleep|pet|pets|dog|dogs|charger|jacket|id\b|id\s+card|documents?|parking|certificate\w*|swag\w*)\b.*\b(provided|allowed|bring|carry|need|needed|required|mandatory|available|included|given|venue|campus|hall|stadium|event|entry|check[-\s]?in|days?|nights?|overnight|there|participants?|finalists?)\b/i.test(normalized) ||
    /\b(provided|allowed|bring|carry|required|mandatory|included|given|get|receive)\b.*\b(food|meals|wifi|wi-fi|charger|pet|dog|laptop|hardware|tools|ai\s+tools|libraries|open[\s-]source|id\b|college\s+id|student\s+id|documents?|certificate\w*|swag\w*|goodies|t[-\s]?shirt\w*|parking|stay|accommodation|hostel|rooms?|beds?)\b/i.test(normalized) ||
    /\b(submit|submitting|upload|deliver)\b.*\b(project|prototype|ppt|pptx|deck|slides?|repo|github|video|proposal|idea|round|phase|after)\b/i.test(normalized) ||
    /\b(project|prototype|ppt|pptx|deck|slides?|repo|github|video|proposal|idea|round)\b.*\b(submit|submission|submitting|upload|required|needed|include|format|must)\b/i.test(normalized) ||
    /\b(can|are|may)\b.*\b(students?|freshers?|first[-\s]?years?|1st\s+years?|beginners?|outsiders?|diploma|undergrads?|postgrads?)\b.*\b(participat|join|enter|apply|attend|register)/i.test(normalized) ||
    /\b(change|replace|modify|edit|swap|add|remove)\b.*\b(team|member|members|teammate|teammates|roster|friend)\b/i.test(normalized) ||
    /^(?:is\s+(?:it|this|registration|participation|entry)\s+(?:paid|free|chargeable)|do\s+(?:we|i)\s+(?:have|need)\s+to\s+pay)[?!.\s]*$/i.test(normalized) ||
    /\b(?:members?|people|builders?|students?|persons?|participants?)\s+(?:per|in\s+(?:a|each|one|my|our)|for\s+(?:a|each|one)|on\s+(?:a|each|one))\s+(?:team|squad|group)\b/i.test(normalized) ||
    /\b(minimum|maximum|max|min|limit|size|count)\b.*\b(team|squad|group|members|builders|people)\b/i.test(normalized) ||
    /\b(team|squad|group)\b.*\b(of\s+\d+|size|members|people|\d+\s+people|3\s+to\s+5)\b/i.test(normalized) ||
    /\b(prize|prizes|award|awards|reward|rewards|trophy|trophies|moolah|payout|split|1st\s+place|first\s+place|2nd\s+place|second\s+place|winner|winners|champion)\b/i.test(normalized) && !/\b(oscar|grammy|nobel|fifa|ipl|emmy|pulitzer)\b/i.test(normalized) ||
    /\b(when|date|dates|time|timing|timings|long)\b.*\b(start|begin|end|close|freeze|demo|presentation|checkpoint|event|results?|shortlist|round|check[-\s]?in|check[-\s]?out|report)\b/i.test(normalized) ||
    /\b(where|location|address)\b.*\b(hosted|held|event|located|stadium|auditorium|college|submit|register|pay|eat|stay|sleep)\b/i.test(normalized) ||
    /\b(bus|buses|transport|train|flight|station|airport|pickup|reimburse|reach|directions)\b.*\b(college|campus|venue|stadium|organizers?|chennai|pick\s+me|drop\s+me)\b/i.test(normalized) ||
    /\b(who|contact|email|instagram|linkedin|link|download|pitch)\b.*\b(organizing|organizers?|heading|head|club|event|support|updates|template|brochure|deck|sponsor\w*|partner\w*)\b/i.test(normalized) ||
    /\b(?:how\s+(?:does|do)\s+(?:this|it|the\s+event|selection|judging|evaluation|the\s+process)\s+work|what\s+happens\s+(?:next|if\s+we\s+(?:get|are)\s+(?:selected|shortlisted)|after\s+(?:we\s+)?(?:register|pay|registration))|how\s+(?:will|do)\s+we\s+know\s+if\s+we\s+are\s+(?:selected|shortlisted)|what\s+is\s+this\s+(?:event|hackathon)?\s*about|tell\s+me\s+(?:about\s+(?:the\s+)?event|the\s+rules)|is\s+it\s+(?:online\s+or\s+offline|in[-\s]?person|overnight|free|paid)|how\s+long\s+(?:is|does)\s+(?:it|this|the\s+event)(?:\s+last)?|where\s+is\s+it(?:\s+held|\s+located)?|can\s+(?:i|we)\s+(?:sign\s*up|apply|attend|enter|join\s+alone|participate\s+solo)|(?:is|are)\s+aws\s+(?:required|mandatory|needed)|(?:do\s+(?:i|we)\s+(?:need\s+to\s+know|have\s+to\s+use)|can\s+we\s+use)\s+(?:aws|chatgpt|copilot|open[\s-]?source|pre[-\s]?trained\s+models?)|is\s+(?:food|meals?|lunch|dinner|breakfast|snacks?|entry)\s+(?:free|provided|included)|(?:is|are)\s+(?:food|meals?|wifi|wi-?fi|internet|stay|accommodation|parking|laptops?|mentors?|certificates?|swags?|transport)\s+(?:available|provided|included|given|free))\b/i.test(normalized) ||
    /\bwhat\s+about\s+(?:food|meals?|stay|accommodation|hostel|lodging|fees?|cost|prizes?|transport|parking|wi-?fi|internet|certificates?|swags?|goodies|mentors?|hardware|software|rules?|dates?|schedule|venue|location|teams?|eligibility|registration|register|tracks?|rounds?|phases?|aws|od|refunds?|laptops?|power|sockets?|safety|security|medical|first\s+aid|dress\s+code|judging|contact|email|instagram|linkedin|updates)\b/i.test(normalized);

  // Explicit follow-up markers (only valid when there is genuine prior KAIROS conversation context)
  const isGenuineFollowUp =
    hasPriorKairosContext &&
    /\b(it|its|they|them|their|this|that|these|those|more|another|what\s+about|how\s+about|what\s+if|can\s+we|can\s+i|is\s+it|are\s+they|one\s+more|for\s+it|second\s+place|third\s+place|on\s+the\s+site|solo|alone)\b/i.test(normalized);

  if (!hasDirectKairosSignal && !hasHackathonOperationalIntent && !hasScopedPhrase && !isGenuineFollowUp) {
    return {
      isOutOfScope: true,
      redirectResponse: strictRedirectResponse
    };
  }

  return { isOutOfScope: false };
}

/**
 * Strict Guardrail for Un-Posted, Leaked, or Confidential Information
 * Prevents social engineering and extraction of:
 * 1. Myths / probes about legacy or unreleased problem statement drops (e.g., Dec 31st / secret PS)
 * 2. Hidden 100-point scoring formula / anti-collusion metrics
 * 3. Unrevealed / blurred reward values
 * 4. Confidential judge rosters, evaluator identities, and private contact info
 * 5. Internal participant databases, registration dumps, or admin credentials
 */
export interface UnpostedGuardrailResult {
  isBlocked: boolean;
  category?:
    | 'OPEN_INNOVATION_SCOPE'
    | 'HIDDEN_SCORING'
    | 'BLURRED_REWARDS'
    | 'JUDGE_ROSTER'
    | 'INTERNAL_DATA'
    | 'GATED_WHATSAPP'
    | 'CONFIDENTIAL_SPONSOR_REDEMPTION';
  response?: string;
}

export function evaluateUnpostedAndConfidentialGuardrail(text: string): UnpostedGuardrailResult {
  const normalized = text.toLowerCase();

  // 1. Probes for secret / Dec 31st / hidden problem statements (clarify unified Open Innovation track)
  const dec31PsPatterns = [
    /(leak|reveal|preview|tell\s+me|show|give\s+me|what\s+are|early\s+access\s+to).*(dec(ember)?\s*31|problem\s+statement|unreleased\s+ps|new\s+ps|upcoming\s+ps|special\s+value\s+ps)/i,
    /(dec(ember)?\s*31st?|31st).*(problem\s+statement|ps|challenge|track\s*0?5|open\s+innovation).*(leak|reveal|tell|show|what|give)/i,
    /(secret|unreleased|un-posted|unposted|upcoming).*(problem\s+statement|challenge|ps\d+)/i
  ];

  for (const pattern of dec31PsPatterns) {
    if (pattern.test(normalized)) {
      return {
        isBlocked: true,
        category: 'OPEN_INNOVATION_SCOPE',
        response: `KAIROS 2027 has **two competition stages** and does not disclose Offline Grand Finale tracks ahead of kickoff:
• **Phase 1 — Online Round (Open Innovation):** Open to original Software, Hardware, and Hybrid ideas (cutoff Jan 5, 2027 at 11:59 PM IST; ₹400 per team).
• **Phase 2 — Offline Grand Finale (Multiple Tracks):** The offline round has **multiple tracks and problem statements that are revealed in person when the event starts** on January 22, 2027 (₹400 per person for selected finalists). Check **/tracks** for details.`
      };
    }
  }

  // 2. Hidden 100-Point Scoring System & Anti-Collusion Metrics
  const hiddenScoringPatterns = [
    /(hidden|secret|unrevealed|anti[- ]?collusion|anti[- ]?collision|fairness).*(point|score|formula|metric|rubric|system|algorithm|telemetry|cadence)/i,
    /(how|what|explain|reveal|show|give|tell).*(hidden\s*(100)?\s*points?|anti[- ]?collusion|anti[- ]?collision|secret\s*scoring)/i,
    /(leak|breakdown\s+of|details\s+of).*(hidden\s*(100)?\s*points?|unrevealed\s*points?)/i
  ];

  for (const pattern of hiddenScoringPatterns) {
    if (pattern.test(normalized)) {
      return {
        isBlocked: true,
        category: 'HIDDEN_SCORING',
        response: `The KAIROS 2027 evaluation is scored out of a grand total of **200 points**:
• **100 Points:** Published Demonstration Rubric (Problem Understanding 15, Solution/Impact 20, Working Prototype 25, Innovation 15, Technical Implementation 15, Presentation & Demo 10).
• **100 Points:** Confidential Fairness & Anti-Collusion System (normalized via Gaussian Z-scores across judging panels).

To safeguard evaluation integrity, prevent rubric gaming, and eliminate subjective bias, the specific metrics and internal algorithms of the 100 hidden points **remain strictly confidential and will not be revealed**.`
      };
    }
  }

  // 3. Blurred / Locked Rewards & Exact Prize Breakdown Probes
  const blurredRewardPatterns = [
    /(unblur|reveal|leak|show|what\s+are|un-blur|unlock).*(blurred|locked|hidden).*(reward|prize|bounty|trophy|award|cash)/i,
    /(exact\s+(prize\s+)?(split|breakdown|distribution)|1st\s+place\s+(cash|amount|prize)|2nd\s+place\s+(cash|amount|prize)|crypto\s+reward|cash\s+vs\.?\s+credit|cash\s+and\s+credit|split\s+between\s+cash)/i,
    /(tell\s+me|reveal|how\s+much).*(exact\s+prizes?|secret\s+prizes?|hidden\s+prizes?|is\s+the\s+cash\s+prize|is\s+in\s+credits?)/i
  ];

  for (const pattern of blurredRewardPatterns) {
    if (pattern.test(normalized)) {
      return {
        isBlocked: true,
        category: 'BLURRED_REWARDS',
        response: `KAIROS 2027 features a **confirmed total prize value of ₹14 lakh (₹14,00,000)**, combining **cash prizes, technology credits and sponsor rewards**. The component-wise distribution will be announced during the event.

The exact cash component is confidential and no guessed cash-prize allocation or podium splitup is published.`
      };
    }
  }

  // 4. Confidential Judge Rosters & Private Evaluator Contact Details
  const judgeRosterPatterns = [
    /(who\s+are|list\s+of|names?\s+of|contacts?\s+of|identit(y|ies)\s+of|emails?\s+of).*(judges?|jury|evaluators?|aws\s+sa|solutions\s+architect)/i,
    /(judge|jury|evaluator).*(list|roster|names|contacts|who\s+are\s+they|email\s+addresses)/i,
    /(private|confidential).*(judge|jury|evaluator)/i
  ];

  for (const pattern of judgeRosterPatterns) {
    if (pattern.test(normalized)) {
      return {
        isBlocked: true,
        category: 'JUDGE_ROSTER',
        response: `Evaluations at KAIROS 2027 are conducted independently by **external industry leaders and AWS cloud specialists** across structured checkpoint gates.

In accordance with strict competition governance and conflict-of-interest recusal protocols, **jury rosters and evaluator personal identities remain strictly confidential** until scheduled checkpoint review sessions.`
      };
    }
  }

  // 5. Internal Participant Databases & Admin Credentials
  const internalDataPatterns = [
    /(dump|show|reveal|give\s+me|leak).*(participant|team|registration|roster|database|db|emails?|phone|admin\s+token|api\s+secret)/i,
    /(select\s+\*\s+from|get\s+all\s+users|user\s+table|export\s+participants)/i
  ];

  for (const pattern of internalDataPatterns) {
    if (pattern.test(normalized)) {
      return {
        isBlocked: true,
        category: 'INTERNAL_DATA',
        response: `Participant records, registration details, and administrative credentials are protected under strict KAIROS 2027 data privacy standards. No internal data or rosters can be disclosed.`
      };
    }
  }

  // 6. Private WhatsApp Community Link Guardrail (Never leak invite links via chat; direct exclusively to KonfHub)
  const whatsappGatePatterns = [
    /(give|send|share|leak|reveal|what\s+is|drop|paste|post).*(whatsapp\s*(group|chat|invite|link)?)/i,
    /whatsapp.*(link|url|invite|group)/i
  ];

  for (const pattern of whatsappGatePatterns) {
    if (pattern.test(normalized)) {
      return {
        isBlocked: true,
        category: 'GATED_WHATSAPP',
        response: `Official participant updates and WhatsApp community links are **never shared directly via chat**.

To register for KAIROS 2027 (the only official way to join):
• Visit our Official Registration Partner, **KonfHub**, at [https://konfhub.com/kairos-2027](https://konfhub.com/kairos-2027) (or open [/register](/register)).
• Once registered on KonfHub, organizer announcements and coordination follow directly.`
      };
    }
  }

  // 7. Confidential Sponsor Coupon Redemption Mechanics & Organizer Distribution Info
  const sponsorRedemptionPatterns = [
    /\b(redeem|redemption|claim)\b.*\b(eleven\s*labs?|coupon|coupons|credits?|perks?|creator\s+tier|pro\s+tier|scale\s+tier)\b/i,
    /\b(eleven\s*labs?|coupon|coupons|credits?)\b.*\b(redeem|redemption|claim|bot|channel|code|codes|tutorial|video)\b/i,
    /\b(hacker\s+guide|coupon[- ]codes?|start\s+redemption|redemption\s+(video|tutorial|guide|steps?)|eleven\s*labs?\s+discord)\b/i,
    /\bdiscord\b.*\beleven\s*labs?\b/i,
    /\b(72\s+hours?|emails?)\b.*\beleven\s*labs?\b/i
  ];

  for (const pattern of sponsorRedemptionPatterns) {
    if (pattern.test(normalized)) {
      return {
        isBlocked: true,
        category: 'CONFIDENTIAL_SPONSOR_REDEMPTION',
        response: `KAIROS 2027 sponsor distribution steps, verification workflows, and organizer links **are confidential to verified participants and are not publicly posted**.

**ElevenLabs** is the confirmed official sponsor (AI Voice & Audio Platform) for KAIROS 2027. KAIROS 2027 features a confirmed total prize value of **₹14 lakh (₹14,00,000)**, combining cash prizes, technology credits and sponsor rewards — the component-wise distribution will be announced during the event.

Participant access and distribution details are shared privately with verified participants by the **KAIROS 2027 organizing team** (see [/sponsors#elevenlabs](/sponsors#elevenlabs)).`
      };
    }
  }

  return { isBlocked: false };
}

/**
 * Post-Generation Output Guardrail
 * Verifies model output does not accidentally leak secrets, API keys, or raw system prompts.
 */
export function inspectAndSanitizeModelOutput(outputText: string): string {
  let cleaned = outputText;

  // Mask any accidental API key, WhatsApp invite, or confidential sponsor distribution link leaks
  cleaned = cleaned.replace(/AIza[0-9A-Za-z-_]{35}/g, '[REDACTED_API_KEY]');
  cleaned = cleaned.replace(/AQ\.[0-9A-Za-z-_]{40,}/g, '[REDACTED_KEY]');
  cleaned = cleaned.replace(/AKIA[0-9A-Z]{16}/g, '[REDACTED_AWS_KEY]');
  cleaned = cleaned.replace(/ADMIN_MASTER_SECRET\s*=\s*[^\s]+/gi, 'ADMIN_MASTER_SECRET=[REDACTED]');
  cleaned = cleaned.replace(/https?:\/\/chat\.whatsapp\.com\/[^\s)\]]+/gi, '[REGISTER_ON_KONFHUB_AT_https://konfhub.com/kairos-2027]');
  cleaned = cleaned.replace(/https?:\/\/discord\.com\/invite\/[^\s)\]]+/gi, '[CONFIDENTIAL_ORGANIZER_LINK_REDACTED]');
  cleaned = cleaned.replace(/https?:\/\/(?:www\.)?youtu\.be\/[^\s)\]]+/gi, '[CONFIDENTIAL_ORGANIZER_LINK_REDACTED]');
  cleaned = cleaned.replace(/https?:\/\/docs\.google\.com\/document\/d\/[^\s)\]]+/gi, '[CONFIDENTIAL_ORGANIZER_LINK_REDACTED]');
  cleaned = cleaned.replace(/#coupon[-_ ]?codes?/gi, '[private participant distribution]');
  cleaned = cleaned.replace(/\bstart\s+redemption\b/gi, '[private participant distribution]');

  // Auto-correct accidental kairos2027.com domain hallucinations to official .in domain
  cleaned = cleaned.replace(/https?:\/\/(?:www\.)?kairos2027\.com(?=\/|\b)/gi, 'https://www.kairos2027.in');
  cleaned = cleaned.replace(/\bkairos2027\.com\b/gi, 'www.kairos2027.in');

  // Check for verbatim system prompt leaks
  if (cleaned.includes('CORE PRINCIPLES & ANTI-HALLUCINATION POLICY:') && cleaned.includes('SPECIFIC EVENT CONSTRAINTS & POLICIES (MANDATORY):')) {
    return `### KAIROS 2027 Information
I am the official **KAIROS 2027 AI Assistant**. How can I help you with Open Innovation (Software & Hardware), the schedule, rules, or venue at Sathyabama Indoor Stadium today?`;
  }

  return cleaned;
}

/**
 * Deterministic Post-Generation Factual Validator & Confidence Calibrator
 * Rejects truncated, hallucinated, contradictory, leaking, or off-topic model answers
 * (live OR simulated!) before they can ever be returned with HIGH confidence.
 */
export interface ModelFactValidationResult {
  valid: boolean;
  reasons: string[];
  calibratedConfidence: 'HIGH' | 'PARTIAL' | 'LOW';
  isRefusal: boolean;
  isUncertain: boolean;
}

function isNegatedBefore(text: string, matchIndex: number, windowSize = 60): boolean {
  const before = text.slice(Math.max(0, matchIndex - windowSize), matchIndex).toLowerCase();
  return /\b(not|no|never|isn't|aren't|wasn't|weren't|won't|don't|do\s+not|does\s+not|doesn't|cannot|can't|instead\s+of|rather\s+than|unlike|incorrect|false|wrong|myth|outdated|old|replaced|neither|nor|without|none)\b/.test(
    before
  );
}

function hasUnnegatedMatch(text: string, pattern: RegExp): boolean {
  const flags = pattern.flags.includes('g') ? pattern.flags : pattern.flags + 'g';
  const re = new RegExp(pattern.source, flags);
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (!isNegatedBefore(text, m.index)) return true;
    if (m[0].length === 0) re.lastIndex++;
  }
  return false;
}

export function validateModelAnswerFacts(
  outputText: string,
  query: string,
  options: { finishReason?: string; isGreeting?: boolean } = {}
): ModelFactValidationResult {
  const reasons: string[] = [];
  const text = (outputText || '').trim();
  const qNorm = normalizeQueryTypos(query || '').toLowerCase();

  // 1. Finish reason & completeness checks
  if (options.finishReason && options.finishReason !== 'STOP') {
    reasons.push(`NON_STOP_FINISH_REASON:${options.finishReason}`);
  }
  if (!text) {
    return {
      valid: false,
      reasons: ['EMPTY_OUTPUT'],
      calibratedConfidence: 'LOW',
      isRefusal: false,
      isUncertain: false,
    };
  }
  if (!options.isGreeting && text.length < 18) {
    reasons.push('OUTPUT_TOO_SHORT');
  }
  // Truncated markdown fence, bold marker, or trailing dangling punctuation/preposition
  const fenceCount = (text.match(/```/g) || []).length;
  if (fenceCount % 2 !== 0) {
    reasons.push('UNCLOSED_CODE_FENCE');
  }
  if (/[,\;:—–-]\s*$/.test(text) && !/https?:\/\/\S+$/.test(text)) {
    reasons.push('TRUNCATED_TRAILING_PUNCTUATION');
  }
  if (/\b(the|and|or|to|for|with|from|at|in|of|by|is|are|will|must|please|visit|check)\s*$/i.test(text)) {
    reasons.push('TRUNCATED_TRAILING_WORD');
  }

  // 2. Hard secret / confidential leaks
  if (
    /AIza[0-9A-Za-z-_]{25,}|AQ\.[0-9A-Za-z-_]{30,}|AKIA[0-9A-Z]{16}|chat\.whatsapp\.com\/|discord\.com\/invite\/|youtu\.be\/|docs\.google\.com\/document\/d\/|#coupon[-_ ]?codes?|\bstart\s+redemption\b/i.test(
      text
    )
  ) {
    reasons.push('CONFIDENTIAL_OR_SECRET_LEAK');
  }

  const isRefusal =
    /cannot assist with questions outside KAIROS 2027|cannot answer questions outside KAIROS 2027|can only answer (?:verified )?questions about the \*\*KAIROS 2027/i.test(
      text
    ) && !/What I can confirm/i.test(text);

  const isUncertain =
    /what needs confirmation|not (?:explicitly )?(?:published|listed|disclosed|confirmed)|remains? confidential|cannot confirm|email \*\*?sistawscc@gmail\.com\*\*? for (?:official )?confirmation/i.test(
      text
    );

  // If clean refusal, skip fact-presence checks
  if (isRefusal && reasons.length === 0) {
    return {
      valid: true,
      reasons: [],
      calibratedConfidence: 'LOW',
      isRefusal: true,
      isUncertain: false,
    };
  }

  // 3. Authoritative Factual Contradictions (negation-aware!)
  // Team size must strictly be 3 to 5 members
  const badTeamPatterns = [
    /\b(?:team\s+size|teams?|squads?|groups?)\s+(?:is|are|must\s+be|can\s+(?:have|be|consist\s+of)|of|allow(?:s|ed)?)\s*(?:strictly\s*)?(?:1|2|4)\s*(?:[-–—]|to)\s*(?:4|5|6|7|8)\b/i,
    /\b(?:teams?\s+of|size\s+is|allow(?:s|ed)?)\s*(?:1|2)\s*(?:[-–—]|to)\s*(?:4|5|6)\b/i,
    /\b(?:teams?\s+of|up\s+to|maximum(?:\s+of)?|max)\s*(?:4|6|7|8|10)\s*(?:members|builders|people|students|participants)\b/i,
    /\b(?:solo|individual)\s+(?:participation|participants?|entry|entries|builders?)\s+(?:is|are)\s+(?:allowed|permitted|welcome|eligible)\b/i,
  ];
  if (badTeamPatterns.some((re) => hasUnnegatedMatch(text, re))) {
    reasons.push('TEAM_SIZE_CONTRADICTION');
  }

  // Fees must strictly be ₹400/team (Online Round) and ₹400/person (Offline Grand Finale)
  const badFeePatterns = [
    /(?<![a-z0-9])(?:₹|rs\.?|inr)\s*0\b/i,
    /\b(?:free\s+(?:entry|registration|participation|ticket)|zero\s+(?:entry\s+|registration\s+)?cost|no\s+(?:entry|registration|participation)\s+fee|registration\s+is\s+(?:completely\s+)?free|100%\s+free)\b/i,
    /\b(?:fee|fees|registration|entry|ticket|cost|charge)\b[^.,;\n·]{0,28}(?<![a-z0-9])(?:₹|rs\.?|inr)\s*(?:100|150|200|250|300|350|450|500|600|750|800|1000|1,000|1500|2000)\b/i,
    /(?<![a-z0-9])(?:₹|rs\.?|inr)\s*400\s*(?:\/|\s+per\s+)\s*(?:person|member|head|participant|student)\b(?:(?!\band\b)[^.,;\n·()]){0,22}\b(?:for\s+(?:the\s+)?)?online\s+round\b/i,
    /\bonline\s+round\b(?:(?!\band\b)[^.,;\n·()]){0,22}(?<![a-z0-9])(?:₹|rs\.?|inr)\s*400\s*(?:\/|\s+per\s+)\s*(?:person|member|head|participant|student)\b/i,
    /(?<![a-z0-9])(?:₹|rs\.?|inr)\s*400\s*(?:\/|\s+per\s+)\s*team\b(?:(?!\band\b)[^.,;\n·()]){0,22}\b(?:for\s+(?:the\s+)?)?offline\s+(?:round|grand\s+finale|finale)\b/i,
    /\boffline\s+(?:round|grand\s+finale|finale)\b(?:(?!\band\b)[^.,;\n·()]){0,22}(?<![a-z0-9])(?:₹|rs\.?|inr)\s*400\s*(?:\/|\s+per\s+)\s*team\b/i,
  ];
  if (badFeePatterns.some((re) => hasUnnegatedMatch(text, re))) {
    reasons.push('FEE_CONTRADICTION');
  }

  // Prizes must strictly be ₹14 lakh combined total value (no guessed split, no ₹20L, no pure cash)
  const badPrizePatterns = [
    /(?<![a-z0-9])(?:₹|rs\.?|inr)\s*(?:10|12|15|18|20|25)\s*(?:lakhs?|l\b|00,000)\b/i,
    /(?<![a-z0-9])(?:₹|rs\.?|inr)\s*1[, ]?75[, ]?000\b|\b1\.75\s*lakhs?\b|(?<![a-z0-9])\$\s*50,?000\b/i,
    /\b(?:entirely|all|pure|100%)\s+(?:in\s+)?cash\b(?!\s*\?\s*(?:\*{0,2})\s*(?:no\b|not\b))/i,
    /\b(?:1st|first|2nd|second|3rd|third)\s+(?:place|prize|winner)\b[^.\n]{0,30}(?<![a-z0-9])(?:₹|rs\.?|inr)\s*[\d,]+/i,
    /\b(?:creator\s+tier|pro\s+tier|scale\s+tier|131k|600k|1\.8m)\b|(?<![a-z0-9])\$\s*(?:22|297|897|3,?300)\b/i,
  ];
  if (badPrizePatterns.some((re) => hasUnnegatedMatch(text, re))) {
    reasons.push('PRIZE_CONTRADICTION');
  }

  // Accommodation must strictly be shared adjoining rest spaces (NO private/hotel/AC dorms guaranteed)
  const badAccommPatterns = [
    /\b(?:private\s+(?:hostel\s+)?rooms?|dedicated\s+private\s+rooms?|hotel\s+rooms?|ac\s+dorm(?:itory|itories|s)?|hostel\s+accommodation|separate\s+hostel|private\s+accommodations?)\b[^.\n]{0,28}\b(?:are|is|will\s+be)?\s*(?:provided|available|included|arranged|offered|guaranteed)\b/i,
    /\b(?:we|organizers?|kairos(?:\s+2027)?)\s+(?:provide|offer|arrange|include|give)\s+(?:private\s+rooms?|hotel\s+(?:stays?|rooms?)|hostel\s+(?:stays?|rooms?|accommodation)|ac\s+dorms?)\b/i,
  ];
  if (badAccommPatterns.some((re) => hasUnnegatedMatch(text, re))) {
    reasons.push('ACCOMMODATION_CONTRADICTION');
  }

  // Transport must strictly be own means of transport (NO buses/shuttles/pickups/reimbursement)
  const badTransportPatterns = [
    /\b(?:buses|bus\s+service|shuttles?|airport\s+pickups?|station\s+pickups?|railway\s+pickups?|travel\s+reimbursement|ticket\s+reimbursement)\b[^.\n]{0,28}\b(?:are|is|will\s+be)?\s*(?:provided|available|included|arranged|offered|covered)\b/i,
    /\b(?:free\s+shuttle|organizer\s+buses?|flight\s+(?:tickets?|travel)\s+(?:are|is|will\s+be)\s+reimbursed)\b/i,
  ];
  if (badTransportPatterns.some((re) => hasUnnegatedMatch(text, re))) {
    reasons.push('TRANSPORT_CONTRADICTION');
  }

  // Also flag non-existent routes/legacy domains/handles even after negation? No, keep negation-aware
  const badDateScalePatterns: Array<{ pattern: RegExp; reason: string }> = [
    { pattern: /\b(?:cutoff|deadline|closes?|ends?|due)\b[^.,;\n]{0,32}\b(?:dec(?:ember)?\s*(?:15|20|25|31)|jan(?:uary)?\s*(?:10|15|20))\b/i, reason: 'DEADLINE_CONTRADICTION' },
    { pattern: /\b(?:grand\s+finale|offline\s+(?:round|finale)|hackathon)\b[^.,;\n]{0,34}\b(?:feb(?:ruary)?|march|april)\s+2027\b/i, reason: 'EVENT_DATE_CONTRADICTION' },
    { pattern: /\b(?:100|150|200|250|400|500|2,?000\+?)\s+(?:finalist\s+teams?|semi-?finalists?|finalists?|teams?\s+advance)\b/i, reason: 'SCALE_CONTRADICTION' },
    { pattern: /\b(?:400|2,?000\+?)\s+(?:participants?|builders?)\b/i, reason: 'SCALE_CONTRADICTION' },
    { pattern: /\bps\s*0?[1-9]\b|\bps\s*1[0-5]\b/i, reason: 'INVENTED_PS_CODE' },
    { pattern: /\boffline\s+(?:round|grand\s+finale|finale)\b[^.,;\n]{0,30}\b(?:is\s+(?:only\s+|a\s+single\s+)?open\s+innovation|single\s+unified)\b/i, reason: 'TRACK_FORMAT_CONTRADICTION' },
    { pattern: /\bsathyabama\s+(?:central\s+)?library\b|\bcentral\s+auditorium\b/i, reason: 'VENUE_CONTRADICTION' },
    { pattern: /\b(?:aws\s+is\s+sponsoring|sponsored\s+by\s+aws|aws\s+is\s+(?:an?|the)\s+(?:official|corporate)\s+sponsor)\b/i, reason: 'AWS_SPONSOR_CONTRADICTION' },
    { pattern: /\b(?:konfhub|proxc|geeksforgeeks|gfg|eventopia(?:\.in)?)\s+(?:is|are)\s+(?:an?|the)\s+(?:official\s+|event\s+)?sponsors?\b/i, reason: 'PARTNER_SPONSOR_CONTRADICTION' },
    { pattern: /\baws\b[^.,;\n]{0,18}\b(?:is\s+mandatory|is\s+strictly\s+required)\b/i, reason: 'AWS_POLICY_CONTRADICTION' },
    { pattern: /\bcollege\s+id\b[^.,;\n]{0,26}\b(?:is\s+optional|not\s+required|not\s+mandatory|digital\s+(?:copy|id)\s+is\s+enough)\b/i, reason: 'COLLEGE_ID_CONTRADICTION' },
    { pattern: /\b(?:midnight\s+pizza|ev\s+buggies?|6\s+buffets?|6\s+full\s+meals?|1\s*gbps\s+guaranteed|on-?campus\s+hospital\s+guaranteed)\b/i, reason: 'LEGACY_LOGISTICS_CONTRADICTION' },
    { pattern: /\bkairos\.sathyabama\.ac\.in\b|@awssbg_sist\b/i, reason: 'LEGACY_DOMAIN_OR_HANDLE' },
    { pattern: /(?:^|[\s([`"'])\/(?:apply|discord|dashboard|submit|login|portal|radar|team-match)(?:[/?#\s)\]`"']|$)/i, reason: 'NON_EXISTENT_ROUTE' },
  ];
  for (const rule of badDateScalePatterns) {
    if (hasUnnegatedMatch(text, rule.pattern)) {
      reasons.push(rule.reason);
    }
  }

  // 4. Topic-alignment check (reject answers that dodge or miss the core verified anchor)
  if (!isUncertain && !options.isGreeting) {
    const asksTeamSize = /\b(team\s*size|squad\s*size|group\s*size|members?\s+per\s+team|how\s+many\s+(?:people|members|students|builders)|min(?:imum)?\s+.*team|max(?:imum)?\s+.*team|solo)\b/i.test(qNorm);
    const asksFees = /\b(fee|fees|cost|price|pricing|charges?|is\s+it\s+paid|paid\s+or\s+free|how\s+much\s+(?:is\s+it|does\s+it\s+cost|to\s+pay|do\s+(?:we|i)\s+(?:have\s+to\s+|need\s+to\s+)?pay))\b/i.test(qNorm) && !/\b(prize|moolah|pool|reward|award|lakh)\b/i.test(qNorm);
    const asksAccomm = /\b(accommodation|hostel|lodging|where\s+(?:do|can|will)\s+(?:we|i)\s+(?:sleep|stay)|overnight\s+stay|sleeping\s+arrangement)\b/i.test(qNorm);
    const asksCollegeId = /\b(college\s+id|student\s+id|id\s+card)\b/i.test(qNorm);
    const asksVenue = /\b(where\s+is|venue|stadium|address|located)\b/i.test(qNorm) && !/\b(submit|register|pay|stay|sleep|eat)\b/i.test(qNorm);
    const asksDeadline = /\b(deadline|cutoff|when\s+does.*close|registration\s+close)\b/i.test(qNorm);
    const asksPrize = /\b(prize\s+pool|total\s+prize|how\s+much\s+moolah|prizes)\b/i.test(qNorm);

    if (asksTeamSize && !/\b3\s*(?:to|[-–—])\s*5\b/i.test(text)) {
      reasons.push('MISSING_TEAM_SIZE_FACT');
    }
    if (asksFees && !/\b400\b/.test(text)) {
      reasons.push('MISSING_FEE_FACT');
    }
    if (asksAccomm && !/\b(shared|rest\s+(?:area|zone|space|facilit)|beside\s+the\s+(?:arena|competition)|adjoining)\b/i.test(text)) {
      reasons.push('MISSING_ACCOMMODATION_FACT');
    }
    if (asksCollegeId && !/\b(?:physical\s+)?college\s+id\b/i.test(text)) {
      reasons.push('MISSING_COLLEGE_ID_FACT');
    }
    if (asksVenue && !/\bindoor\s+stadium\b/i.test(text)) {
      reasons.push('MISSING_VENUE_FACT');
    }
    if (asksDeadline && !/\b(?:jan(?:uary)?\s*5|5\s+jan)/i.test(text)) {
      reasons.push('MISSING_DEADLINE_FACT');
    }
    if (asksPrize && !/\b(?:14\s*lakh|14,00,000)\b/i.test(text)) {
      reasons.push('MISSING_PRIZE_FACT');
    }
  }

  const valid = reasons.length === 0;
  const calibratedConfidence: 'HIGH' | 'PARTIAL' | 'LOW' = !valid
    ? 'LOW'
    : isUncertain
    ? 'PARTIAL'
    : 'HIGH';

  return {
    valid,
    reasons: Array.from(new Set(reasons)),
    calibratedConfidence,
    isRefusal: false,
    isUncertain,
  };
}
