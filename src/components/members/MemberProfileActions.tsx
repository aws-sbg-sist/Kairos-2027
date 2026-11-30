'use client';

import React, { useState } from 'react';
import { Share2, Download } from 'lucide-react';
import { OrgMember } from '@/types';

export function MemberProfileActions({ member }: { member: OrgMember }) {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleDownloadProof = () => {
    const certText = `KAIROS 2027 — VERIFIED ORGANIZER CREDENTIAL
Organization: AWS Student Builder Group (SIST Chapter)
Host: Sathyabama Institute of Science and Technology, Chennai
Lead Organizer: Thenappan T (Register No: 44110855), President & SBGL

Contributor Name: ${member.fullName}
Role: ${member.roleTitle}
Division: ${member.division}

Tier: ${member.tier}
Graduation Class: ${member.graduationYear || '2027'}
Department: ${member.academicDepartment}

AWS Certifications:
${(member.awsCertifications || []).map((c) => `- ${c}`).join('\n')}

Verified Badges:
${(member.badges || []).map((b) => `- ${b}`).join('\n')}

Issued on behalf of the Executive Directorate, AWS Student Builder Group SIST.
Verify at https://www.kairos2027.in/members/${member.username}`;

    const blob = new Blob([certText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${member.username}_kairos_2027_credential.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleShare}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs hover:border-slate-700 transition"
      >
        <Share2 className="w-3.5 h-3.5" />
        {copied ? 'Link Copied!' : 'Share Dossier'}
      </button>
      <button
        onClick={handleDownloadProof}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs hover:border-slate-700 transition"
      >
        <Download className="w-3.5 h-3.5 text-purple-400" />
        Verified Certificate (.txt)
      </button>
    </div>
  );
}
