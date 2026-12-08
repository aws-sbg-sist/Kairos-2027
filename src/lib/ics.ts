export function generateKairosICS(): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AWS Student Builder Group SIST//KAIROS 2027//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:KAIROS 2027 Hackathon',
    'X-WR-TIMEZONE:Asia/Kolkata',
    
    // VTIMEZONE for Asia/Kolkata
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Kolkata',
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'END:STANDARD',
    'END:VTIMEZONE',

    // Master Event
    'BEGIN:VEVENT',
    'UID:kairos-2027-main-event@awssbg-sist.in',
    'DTSTAMP:20261025T090000Z',
    'DTSTART;TZID=Asia/Kolkata:20270122T121500',
    'DTEND;TZID=Asia/Kolkata:20270124T170000',
    'SUMMARY:KAIROS 2027 | 48-Hour AWS Cloud Hackathon',
    'DESCRIPTION:48-Hour Student Hackathon organized by AWS Student Builder Group - SIST Chapter. Venue: Sathyabama Indoor Stadium. Top 75 Finalist Teams. Open Innovation (Software & Hardware). 7 Complimentary Meals.',
    'LOCATION:Sathyabama Indoor Stadium, Sathyabama Institute of Science and Technology, Chennai, Tamil Nadu 600119, India',
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'TRIGGER:-PT24H',
    'ACTION:DISPLAY',
    'DESCRIPTION:Reminder: KAIROS 2027 begins tomorrow at Sathyabama Indoor Stadium!',
    'END:VALARM',
    'END:VEVENT',

    // Code Freeze Milestone
    'BEGIN:VEVENT',
    'UID:kairos-2027-code-freeze@awssbg-sist.in',
    'DTSTAMP:20261025T090000Z',
    'DTSTART;TZID=Asia/Kolkata:20270124T121500',
    'DTEND;TZID=Asia/Kolkata:20270124T131500',
    'SUMMARY:KAIROS 2027: Code Freeze & Finalist Demo Setup',
    'DESCRIPTION:48-hour sprint ends at 12:15 PM IST. GitHub repositories freeze and teams set up for Checkpoint 3 and Top 10 stage pitches.',
    'LOCATION:Sathyabama Indoor Stadium',
    'STATUS:CONFIRMED',
    'END:VEVENT',

    // Grand Stage Demos & Valedictory
    'BEGIN:VEVENT',
    'UID:kairos-2027-demos-valedictory@awssbg-sist.in',
    'DTSTAMP:20261025T090000Z',
    'DTSTART;TZID=Asia/Kolkata:20270124T131500',
    'DTEND;TZID=Asia/Kolkata:20270124T170000',
    'SUMMARY:KAIROS 2027: Top 10 Stage Pitches & Closing Awards',
    'DESCRIPTION:Top 10 finalist pitches before the external jury, followed by Track Champions and Overall Winners.',
    'LOCATION:Sathyabama Indoor Stadium',
    'STATUS:CONFIRMED',
    'END:VEVENT',

    'END:VCALENDAR'
  ];

  return lines.join('\r\n');
}
