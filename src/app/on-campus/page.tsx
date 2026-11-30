'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { EVENT_CONFIG } from '@/lib/config';
import {
  MapPin,
  Bus,
  Shirt,
  ShieldAlert,
  Lock,
  Bed,
  Navigation,
  Clock,
  CheckCircle2,
  Building2,
  PhoneCall,
  ShieldCheck,
  Compass,
  Download,
  ExternalLink,
  ClipboardCheck,
  FileText
} from 'lucide-react';

export default function OnCampusGuidePage() {
  const [selectedHub, setSelectedHub] = useState<'central' | 'tambaram' | 'airport' | 'cmbt'>('central');
  const [selectedFloor, setSelectedFloor] = useState<'ground' | 'first' | 'second' | 'top'>('ground');

  const busRoutes = {
    central: {
      hubName: 'Chennai Central Railway Station (MAS)',
      boardingPoint: 'Main Portico / Pillar 4 Pickup Bay',
      departureTimes: ['Friday, Jan 22 at 06:45 AM', 'Friday, Jan 22 at 07:30 AM'],
      returnDeparture: 'Sunday, Jan 24 :  05:15 PM from Indoor Auditorium Gate',
      transitDuration: 'Approx. 55 mins via OMR Express Corridor',
      driverPOC: 'Bus Captain Murugan: +91 94441 23451'
    },
    tambaram: {
      hubName: 'Tambaram Railway Station (TBM)',
      boardingPoint: 'East Tambaram Bus Stand / Sathyabama Pickup Standee',
      departureTimes: ['Friday, Jan 22 at 07:00 AM', 'Friday, Jan 22 at 07:45 AM'],
      returnDeparture: 'Sunday, Jan 24 :  05:15 PM from Indoor Auditorium Gate',
      transitDuration: 'Approx. 40 mins via Medavakkam Bypass',
      driverPOC: 'Bus Captain Velu: +91 94441 23452'
    },
    airport: {
      hubName: 'Chennai International Airport (MAA)',
      boardingPoint: 'Arrival Terminal T1: Pillar 12 Coach Bay',
      departureTimes: ['Friday, Jan 22 at 07:15 AM', 'Friday, Jan 22 at 08:00 AM'],
      returnDeparture: 'Sunday, Jan 24 :  05:15 PM from Indoor Auditorium Gate',
      transitDuration: 'Approx. 45 mins via Radial Road',
      driverPOC: 'Bus Captain Sundar: +91 94441 23453'
    },
    cmbt: {
      hubName: 'CMBT Koyambedu Inter-State Bus Terminus',
      boardingPoint: 'Platform 3 Private Coach Drop / Sathyabama Standee',
      departureTimes: ['Friday, Jan 22 at 06:30 AM', 'Friday, Jan 22 at 07:15 AM'],
      returnDeparture: 'Sunday, Jan 24 :  05:15 PM from Indoor Auditorium Gate',
      transitDuration: 'Approx. 60 mins via Inner Ring Road',
      driverPOC: 'Bus Captain Rajesh: +91 94441 23454'
    }
  };

  const floorplans = {
    ground: {
      title: 'Ground Level :  Registration, Keynote Auditorium & Arena Foyer',
      facilities: [
        'Grand Red-Carpet Check-In & Smart NFC Badge Encoding Desks',
        'Main Keynote Auditorium (20x10ft 4K LED Screen & AV Array)',
        'Sponsor Innovation Lounge & Partner Kiosks (AWS Bedrock Arena)',
        '24/7 Filter Coffee & Electrolyte Hydration Bar'
      ]
    },
    first: {
      title: 'First Floor :  Hacking Bays LH1 & LH2 (Teams 01 to 50)',
      facilities: [
        'Dedicated Team Bays with Spike-Protected Power Drops',
        'Dual-Band 1Gbps High-Density Wi-Fi Access Points',
        'AWS Solutions Architects Roaming Walkabout Clinic',
        'Hardware Prototyping Corner (Microcontrollers & Soldering Stations)'
      ]
    },
    second: {
      title: 'Second Floor :  Hacking Bay LH3 (Teams 51 to 100) & Focus Labs',
      facilities: [
        'Teams 51 to 100 Assigned Workstations',
        'Silent Code Sprint Pods for Deep Architecture Sprints',
        'Rest & Recline Stations with Ergonomic Bean Bags',
        'First Aid & Emergency Health Station'
      ]
    },
    top: {
      title: 'Top Floor :  Grand Jury Deliberation Suites & Dining Corridor',
      facilities: [
        'VIP Jury Scoring Rooms (PIN-Protected Digital Rubric Terminals)',
        'Faculty & Institutional Leadership Lounge',
        'Segregated Catering Buffet Corridors (Hot Meals & Midnight Fuel)',
        'Private Video Interview & Podcast Production Studio'
      ]
    }
  };

  const currentBus = busRoutes[selectedHub];
  const currentFloor = floorplans[selectedFloor];

  return (
    <div className="min-h-screen flex flex-col bg-aws-canvas text-aws-snow">
      <Navbar />

      <main className="flex-grow pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* Header */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono text-purple-300 bg-aws-squidInk border border-purple-500/30">
              <MapPin className="w-3.5 h-3.5 text-purple-400" />
              <span>Round 2: Top 100 Teams Finalist Guide • Jan 22 to 24, 2027</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
              On-Campus Venue & <span className="gradient-text-kairos">Logistics Guide</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
              Everything the Top 100 Finalist Teams need to know regarding Sathyabama Indoor Auditorium floorplans, university transit bus shuttles, builder streetwear kits, and 24/7 security.
            </p>
          </div>

          {/* Section 1: Interactive Venue Map & Floorplan */}
          <div className="p-6 sm:p-10 rounded-3xl bg-aws-card border border-slate-700/60 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-slate-950 border border-purple-500/40 p-1.5 shrink-0 shadow-md">
                  <Image
                    src="/assets/venue.png"
                    alt="Venue Symbol"
                    fill
                    className="object-contain"
                  />
                </div>
                <div>
                  <span role="status" className="text-xs font-mono text-purple-400 font-medium">Venue Layout</span>
                  <h2 className="text-xl sm:text-2xl font-display font-black text-white">
                    Sathyabama Indoor Auditorium
                  </h2>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono text-slate-400">
                  Rajiv Gandhi Salai (OMR), Chennai - 600119
                </span>
                <a
                  href={EVENT_CONFIG.venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/30 text-sky-300 text-xs font-mono font-semibold transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Sathyabama Indoor Auditorium Live Arena */}
            <div className="relative rounded-2xl overflow-hidden border border-purple-500/30 bg-slate-950/80 aspect-[21/9] max-h-[320px] w-full flex items-center justify-center group shadow-xl">
              <Image
                src="/assets/visuals/arena-stage.jpg"
                alt="Sathyabama Indoor Auditorium Hackathon Arena with active participant bays and main stage"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-slate-300">
                <span className="bg-slate-900/90 px-3 py-1 rounded-lg border border-slate-700/60 backdrop-blur-md">
                  Indoor Auditorium - 100 Hacking Bays & 24/7 Operations Hub
                </span>
                <span className="hidden sm:inline-block bg-gradient-to-r from-purple-700 to-purple-900/90 text-white font-bold px-3 py-1 rounded-lg shadow-md">
                  100 Elite National Teams
                </span>
              </div>
            </div>

            {/* Floor selector tabs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {(['ground', 'first', 'second', 'top'] as const).map((floor) => (
                <button
                  key={floor}
                  type="button"
                  onClick={() => setSelectedFloor(floor)}
                  className={`min-h-[44px] p-3 rounded-xl text-xs font-bold font-mono capitalize transition-all active:scale-[0.96] ${selectedFloor === floor
                      ? 'btn-primary-themed text-white shadow-md'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-700/60 hover:border-purple-500/40'
                    }`}
                >
                  {floor} Floor
                </button>
              ))}
            </div>

            {/* Active Floor Plan Details with Coding Workspace Visual */}
            <div className="p-6 rounded-2xl bg-aws-squidInk border border-purple-500/30 space-y-6">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                <h3 className="text-lg font-bold text-white font-display">
                  {currentFloor.title}
                </h3>
                <span className="text-xs font-mono text-emerald-400 font-semibold px-2.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/30">
                  Gigabit Mesh & Spike-Protected Drops
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Facilities List (7 cols) */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentFloor.facilities.map((fac, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-start gap-2.5 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                      <span>{fac}</span>
                    </div>
                  ))}
                </div>

                {/* Workspace Floor Visual (5 cols) */}
                <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-slate-700/60 bg-slate-950 aspect-video flex items-center justify-center shadow-lg group">
                  <Image
                    src={selectedFloor === 'first' || selectedFloor === 'second' ? '/assets/coding-workspace.png' : '/assets/venue.png'}
                    alt="Floor Visual Architecture"
                    fill
                    className="object-contain p-2 group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute bottom-2 left-2 bg-slate-900/80 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono text-purple-300 border border-slate-800">
                    {selectedFloor === 'first' || selectedFloor === 'second' ? 'Hacking Bay Workstation Layout' : 'Complex Arena Hub'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Sathyabama Bus Fleet Scheduler */}
          <div className="p-6 sm:p-10 rounded-3xl bg-aws-card border border-slate-700/60 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <span role="status" className="text-xs font-mono text-sky-400 font-medium">Campus Transit Shuttles</span>
                <h2 className="text-xl sm:text-2xl font-display font-black text-white">
                  Sathyabama Chartered Bus Fleet
                </h2>
              </div>
              <span className="text-xs font-mono text-purple-400 font-bold">
                Chartered for Shortlisted Teams
              </span>
            </div>

            <p className="text-xs text-slate-300">
              Complimentary university buses pick up builders from primary Chennai transit junctions on Friday morning and provide return dispersal on Sunday evening.
            </p>

            {/* Hub Selector Pills */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {[
                { id: 'central', label: 'Chennai Central (MAS)' },
                { id: 'tambaram', label: 'Tambaram (TBM)' },
                { id: 'airport', label: 'Chennai Airport (MAA)' },
                { id: 'cmbt', label: 'CMBT Koyambedu' },
              ].map(h => (
                <button
                  key={h.id}
                  onClick={() => setSelectedHub(h.id as any)}
                  className={`p-3 rounded-xl text-xs font-bold transition-colors ${selectedHub === h.id
                      ? 'bg-sky-500 text-slate-950 font-bold shadow-md'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-700/60'
                    }`}
                >
                  {h.label}
                </button>
              ))}
            </div>

            {/* Selected Bus Route Schedule Details */}
            <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-700/60 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-white">
                  Route: {currentBus.hubName}
                </h3>
                <span className="text-xs font-mono text-slate-400">{currentBus.transitDuration}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="font-mono text-purple-300 font-bold block">Boarding Landmark</span>
                  <span className="text-slate-200">{currentBus.boardingPoint}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="font-mono text-emerald-400 font-bold block">Friday Morning Departures</span>
                  <ul className="text-slate-200 space-y-0.5">
                    {currentBus.departureTimes.map((t, i) => (
                      <li key={i}>• {t}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="font-mono text-purple-400 font-bold block">Sunday Return Dispersal</span>
                  <span className="text-slate-200">{currentBus.returnDeparture}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="font-mono text-sky-400 font-bold block">Driver & Transit POC</span>
                  <span className="text-slate-200 font-mono">{currentBus.driverPOC}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Night Safety & Rest Protocols */}
          <div className="p-6 sm:p-10 rounded-3xl bg-aws-card border border-slate-700/60 shadow-xl space-y-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <div>
                <span role="status" className="text-xs font-mono text-emerald-400 font-medium">Builder Welfare</span>
                <h2 className="text-xl sm:text-2xl font-display font-black text-white">
                  Night Safety, Rest & Medical Protocols
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-700/60 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center"><Lock className="w-4 h-4" /></div>
                <h4 className="text-sm font-bold text-white">10 PM Night Lock-In Protocol</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Campus perimeter security activates at 10:00 PM nightly. No external visitor entry is permitted between 10 PM and 6 AM to guarantee full builder safety.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-700/60 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center"><Bed className="w-4 h-4" /></div>
                <h4 className="text-sm font-bold text-white">Segregated Rest Corridors</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Quiet relaxation lounges and dedicated hostel rooms with separate secured stairwells are provided for men and women builders to take scheduled sleep breaks.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-700/60 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center"><ShieldAlert className="w-4 h-4" /></div>
                <h4 className="text-sm font-bold text-white">24/7 Campus Medical Care</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  On-campus emergency health center with qualified nursing staff and on-call university medical doctor available throughout the 48-hour continuous sprint.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3.5: Mandatory Packing Checklist & OD Letter Support */}
          <div className="p-6 sm:p-10 rounded-3xl bg-aws-card border border-slate-700/60 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <ClipboardCheck className="w-5 h-5 text-purple-400" />
                <div>
                  <span role="status" className="text-xs font-mono text-purple-400 font-medium">Finalist Preparation</span>
                  <h2 className="text-xl sm:text-2xl font-display font-black text-white">
                    Outstation Checklist &amp; College On-Duty (OD) Letters
                  </h2>
                </div>
              </div>
              <a
                href={EVENT_CONFIG.downloads.brochurePdf}
                download="KAIROS_2027_Official_Brochure.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white text-white hover:text-slate-950 border border-white/15 text-xs font-mono font-bold transition-colors shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Official Brochure / OD PDF</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 font-mono text-purple-300 font-bold">
                  <FileText className="w-4 h-4" />
                  <span>College On-Duty (OD) Permission Protocol</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Students requiring departmental OD permission for <strong>Jan 22–24, 2027</strong> can attach the downloadable Official Brochure PDF alongside their registered <strong>Team Code</strong> and Round 2 shortlist confirmation email.
                </p>
                <p className="text-slate-400 font-mono">
                  Secretariat verification for faculty/HOD inquiries: sistawscc@gmail.com · +91 6381801640
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2.5">
                <div className="font-mono text-emerald-400 font-bold mb-1">
                  Mandatory Builder Packing List
                </div>
                <ul className="space-y-1.5 text-slate-200">
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" /><span>Valid physical College ID Card &amp; Government Photo ID (Aadhaar / PAN / DL)</span></li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" /><span>Digital Pass QR code screenshot or `/portal/pass` access for check-in</span></li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" /><span>Laptop, power brick, multi-plug extension strip &amp; Ethernet/USB-C dongle</span></li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" /><span>Hoodie / light jacket for overnight indoor stadium air-conditioning</span></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Section 4: Complimentary Builder Streetwear Kit */}
          <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-aws-squidInk to-slate-950 border border-purple-500/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span role="status" className="text-xs font-mono text-purple-400 font-medium">Finalist Merch Crate</span>
              <h3 className="text-2xl font-bold text-white font-display">
                Complimentary Streetwear Builder Kit
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Every finalist receives an exclusive heavyweight builder t-shirt, laser-etched smart NFC badge, holographic stickers, and sponsor swag kit upon Friday check-in.
              </p>
            </div>
            <Link
              href="/register"
              className="px-6 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-700 to-purple-900 text-white hover:brightness-110 transition-colors shadow-md flex-shrink-0 flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5 text-purple-200" />
              <span>Registrations Locked (Opening Soon)</span>
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
