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
 * Strict Closed-Domain Scope Enforcement (Default-Deny)
 * Strictly limits the chatbot to KAIROS 2027 hackathon topics (event overview, schedule,
 * Open Innovation Software & Hardware, onboarding, rules, evaluation, ₹14 lakh combined total prize value,
 * Sathyabama venue details, and sponsorships), and denies everything else.
 */
export function evaluateScopeGuardrail(
  text: string,
  hasPriorKairosContext = false
): { isOutOfScope: boolean; redirectResponse?: string } {
  const normalized = text.toLowerCase().trim();

  const strictRedirectResponse = `I am strictly the **KAIROS 2027 Hackathon Assistant** and can only answer questions related to the **KAIROS 2027 hackathon** (official KonfHub registration, Open Innovation across Software & Hardware, 48-hour schedule, rules, evaluation rubric, ₹14 lakh combined total prize value, Sathyabama venue details, and sponsorships/partnerships).

I cannot answer general knowledge, coding help, technical trivia, or questions unrelated to KAIROS 2027.`;

  // Allow simple conversational greetings / acknowledgments
  if (/^(hi|hello|hey|good\s+(morning|afternoon|evening)|greetings|namaste|thanks|thank\s+you|ok|okay)[!.?\s]*$/i.test(normalized)) {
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

  const hasHackathonOperationalIntent = /\b(team\s*size|teammate|teammates|cross[-\s]?college|inter[-\s]?college|cross[-\s]?department|solo\b|find\s+team|register\s+(your\s+)?interest|registering|whatsapp|evaluat(e|ion)|rubric|hidden\s+points?|judge|jury|judges|sponsor|sponsors|sponsorship|sponsoring|partner|partners|partnership|partnering|sponsor\s+perks?|prospectus|tier\b|coupon\s+(code|codes|redemption)|redeem\s+(coupon|credits?)|internship|internships|job\s+opportunities|startup\s+connections?|venue|schedule|timetable|deadline|cutoff|finalist|finalists|shortlist|shortlisted|dem[o0]\s+(duration|minutes|presentation)|live\s+demo|ip\s+ownership|intellectual\s+property|pre[-\s]?existing|pre[-\s]?built|code\s+authenticity|code\s+velocity|eligibility|eligible|all\s+engineering\s+branches|first[-\s]?year|1st\s+year|2nd\s+year|3rd\s+year|4th\s+year|final\s+year|freshers?|undergraduate|postgraduate|ug\b|pg\b|b\.?tech|m\.?tech|b\.?e\b|bca\b|mca\b|diploma|ece|eee|mechanical|non[-\s]?cs|7\s+meals?|complimentary\s+meals?|meals?\s+provided|midnight\s+snacks?|veg\b|non[-\s]?veg|vegetarian|vegan|parking|dress\s+code|check[-\s]?in|check[-\s]?out|rest\s+(area|areas|zone|zones|space|spaces|facilities)|overnight\s+security|leave\s+(the\s+)?campus|step\s+out|first\s+aid|extension\s+(surge\s+)?board|power\s+strip|organizer|organizers|organizing|helpdesk|amazon\s+bedrock|cloud\s+quest|aws\s+services|hardware\s+and\s+software|software\s+and\s+hardware|software\s+vs\s+hardware|railway\s+station|airport\s+pickup|shuttle|shuttles|reimburse|reimbursement|refund|refunds|cancel|cancellation|non[-\s]?refundable|receipt|campus\s+transport|reach\s+(the\s+)?(campus|college|venue|stadium)|directions\s+to\s+(the\s+)?(campus|college|venue|stadium)|campus\s+(location|directions|gates?|entry)|how\s+to\s+join|how\s+do\s+i\s+join|what\s+can\s+we\s+build|what\s+are\s+the\s+(tracks|awards|dates|rules|prizes|updates)|what\s+(should|do)\s+(i|we)\s+(bring|carry|pack|submit|prepare|do\s+next)|things\s+to\s+bring|bring\s+(my|our|a)\s+(laptop|charger|extension|pet|dog|hardware|esp32|raspberry|id\b|college\s+id|student\s+id|govt?\s+id|documents?|pillow|blanket|jacket|sweater)|college\s+id|student\s+id|gov(?:t|ernment)?\s+(photo\s+)?id|id\s+card|id\s+proof|aadha?r|documents?\s+(to\s+bring|required|needed|for\s+entry|for\s+check[-\s]?in)|esp32|raspberry\s+pi|arduino|certificates?|swag\s*kits?|swags?|goodies|t[-\s]?shirts?|nfc\s+badges?|trophies|trophy|working\s+prototype|ppt\b|pptx\b|pitch\s+slides?|after\s+(we\s+|i\s+)?(pay|paying|payment|register|registering)|where\s+(do|should|to)\s+(we|i)\s+submit|how\s+(do|should|to)\s+(we|i)\s+submit|project\s+submission|submission\s+(portal|link|form|deadline|guidelines?|format|include))\b/i.test(normalized);

  // Also check contextual phrasing like "food at venue", "fees to join", "pets to the venue", "prizes for winners", "dates of the event", "members in a team", "change my team"
  const hasScopedPhrase =
    /\b(fee|fees|cost|pay|paid|paying|payment|refund|refunds|free)\b.*\b(participat|register|join|enter|attend|team|hack|select|submit|project|shortlist)/i.test(normalized) ||
    /\b(participat\w*|register\w*|registration|join\w*|enter\w*|entry|attend\w*|team\w*|hack\w*|select\w*|submit\w*|project\w*)\b.*\b(fee|fees|cost|pay|paid|paying|payment|refund|refunds|free)\b/i.test(normalized) ||
    /\b(food|meals|lunch|dinner|breakfast|snacks|wifi|wi-fi|stay|accommodation|hostel|rest|sleep|pet|pets|dog|dogs|charger|jacket|id\b|id\s+card|documents?|parking|certificate\w*|swag\w*)\b.*\b(provided|allowed|bring|carry|need|needed|required|mandatory|available|venue|campus|hall|stadium|event|entry|check[-\s]?in|days?|nights?|there|participants?|finalists?)\b/i.test(normalized) ||
    /\b(provided|allowed|bring|carry|required|mandatory|get|receive)\b.*\b(food|meals|wifi|wi-fi|charger|pet|dog|laptop|hardware|tools|ai\s+tools|libraries|open[\s-]source|id\b|college\s+id|student\s+id|documents?|certificate\w*|swag\w*|goodies|t[-\s]?shirt\w*|parking)\b/i.test(normalized) ||
    /\b(submit|submitting|upload|deliver)\b.*\b(project|prototype|ppt|pptx|deck|slides?|repo|github|video|proposal|idea|round|phase|after)\b/i.test(normalized) ||
    /\b(project|prototype|ppt|pptx|deck|slides?|repo|github|video|proposal|idea|round)\b.*\b(submit|submission|submitting|upload|required|needed|include|format|must)\b/i.test(normalized) ||
    /\b(can|are|may)\b.*\b(students?|freshers?|first[-\s]?years?|1st\s+years?|beginners?|outsiders?|diploma|undergrads?|postgrads?)\b.*\b(participat|join|enter|apply|attend|register)/i.test(normalized) ||
    /\b(change|replace|modify|edit|swap|add|remove)\b.*\b(team|member|members|teammate|teammates|roster|friend)\b/i.test(normalized) ||
    /\b(minimum|maximum|max|min|limit|size)\b.*\b(team|members|builders)\b/i.test(normalized) ||
    /\b(team|squad|group)\b.*\b(of\s+\d+|size|members|8\s+people|3\s+to\s+5)\b/i.test(normalized) ||
    /\b(prize|prizes|award|awards|reward|rewards|trophy|trophies|moolah|payout|split|1st\s+place|first\s+place|2nd\s+place|second\s+place|winner|winners|champion)\b/i.test(normalized) && !/\b(oscar|grammy|nobel|fifa|ipl|emmy|pulitzer)\b/i.test(normalized) ||
    /\b(when|date|dates|time|timing|timings|long)\b.*\b(start|begin|end|close|freeze|demo|presentation|checkpoint|event|results?|shortlist|round|check[-\s]?in|check[-\s]?out|report)\b/i.test(normalized) ||
    /\b(where|location|address)\b.*\b(hosted|held|event|located|stadium|auditorium|college|submit|register|pay)\b/i.test(normalized) ||
    /\b(bus|buses|transport|train|flight|station|airport|pickup|reimburse|reach|directions)\b.*\b(college|campus|venue|stadium|organizers?|chennai|pick\s+me|drop\s+me)\b/i.test(normalized) ||
    /\b(who|contact|email|instagram|linkedin|link|download|pitch)\b.*\b(organizing|organizers?|heading|head|club|event|support|updates|template|brochure|deck|sponsor\w*|partner\w*)\b/i.test(normalized);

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
