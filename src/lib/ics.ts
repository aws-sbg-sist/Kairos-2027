import { EVENT_CONFIG } from '@/lib/config';

export function generateKairosICS(): string {
  const venue = `${EVENT_CONFIG.venue.name}, ${EVENT_CONFIG.venue.address}`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AWS Student Builder Group SIST//KAIROS 2027//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:KAIROS 2027 — National Student Hackathon',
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

    // Phase 1: Online Round Cutoff
    'BEGIN:VEVENT',
    'UID:kairos-2027-online-cutoff@kairos2027.in',
    'DTSTAMP:20261219T074500Z',
    'DTSTART;TZID=Asia/Kolkata:20270105T230000',
    'DTEND;TZID=Asia/Kolkata:20270105T235900',
    'SUMMARY:KAIROS 2027: Online Round Cutoff (11:59 PM IST)',
    'DESCRIPTION:Phase 1 Online Round (Open Innovation — Software, Hardware & Hybrid) closes at 11:59 PM IST. Registration fee: Rs. 400 per team on KonfHub (https://konfhub.com/kairos-2027).',
    'LOCATION:Online — https://konfhub.com/kairos-2027',
    'STATUS:CONFIRMED',
    'END:VEVENT',

    // Phase 2 Check-In & Opening
    'BEGIN:VEVENT',
    'UID:kairos-2027-checkin@kairos2027.in',
    'DTSTAMP:20261219T074500Z',
    'DTSTART;TZID=Asia/Kolkata:20270122T093000',
    'DTEND;TZID=Asia/Kolkata:20270122T121500',
    'SUMMARY:KAIROS 2027: Finalist Check-In & Opening Ceremony',
    'DESCRIPTION:Offline venue check-in starts at 9:30 AM IST for the 75 selected finalist teams (Rs. 400 per person). Multiple offline tracks and problem statements are revealed in person when the event starts.',
    `LOCATION:${venue}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'TRIGGER:-PT24H',
    'ACTION:DISPLAY',
    'DESCRIPTION:Reminder: KAIROS 2027 check-in opens tomorrow at 9:30 AM IST at Sathyabama Indoor Stadium!',
    'END:VALARM',
    'END:VEVENT',

    // 48-Hour Competition Clock
    'BEGIN:VEVENT',
    'UID:kairos-2027-competition-clock@kairos2027.in',
    'DTSTAMP:20261219T074500Z',
    'DTSTART;TZID=Asia/Kolkata:20270122T121500',
    'DTEND;TZID=Asia/Kolkata:20270124T121500',
    'SUMMARY:KAIROS 2027: 48-Hour Competition Clock',
    'DESCRIPTION:Exact 48-hour continuous build window (Jan 22 12:15 PM IST to Jan 24 12:15 PM IST). 75 finalist teams (225-375 expected builders). Combined total prize value: Rs. 14 lakh (cash prizes, technology credits & sponsor rewards). Independent event by AWS Student Builder Group — SIST Chapter.',
    `LOCATION:${venue}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',

    // Stage Demos & Valedictory (after 48-hour clock finishes)
    'BEGIN:VEVENT',
    'UID:kairos-2027-valedictory@kairos2027.in',
    'DTSTAMP:20261219T074500Z',
    'DTSTART;TZID=Asia/Kolkata:20270124T131500',
    'DTEND;TZID=Asia/Kolkata:20270124T170000',
    'SUMMARY:KAIROS 2027: Stage Demos & Valedictory Ceremony (Tentative)',
    'DESCRIPTION:Post-clock stage demos, jury deliberation, and concluding valedictory & awards presentation following the 12:15 PM IST code freeze.',
    `LOCATION:${venue}`,
    'STATUS:TENTATIVE',
    'END:VEVENT',

    'END:VCALENDAR'
  ];

  return lines.join('\r\n');
}
