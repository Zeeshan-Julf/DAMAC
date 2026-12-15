import React from 'react';
import {Phone} from 'lucide-react';
import {PHONE_LINK} from '../data/brochurePages';

interface CallClarificationSectionProps {
  sectionRef?: React.RefObject<HTMLElement | null>;
  onCallClick: () => void;
}

export function CallClarificationSection({
  sectionRef,
  onCallClick,
}: CallClarificationSectionProps) {
  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-[640px] text-center"
      aria-labelledby="questions-title"
      style={{
        paddingTop: '14px',
        paddingBottom: 'calc(28px + env(safe-area-inset-bottom))',
        paddingLeft: 'max(16px, env(safe-area-inset-left))',
        paddingRight: 'max(16px, env(safe-area-inset-right))',
      }}
    >
      <h2
        id="questions-title"
        className="font-display m-0 mb-2 text-[22px] leading-[1.25] font-bold text-[#073763]"
      >
        Interested in This Property?
      </h2>
      <p className="m-0 mb-4 text-[16px] leading-[1.5] text-[#334155]">
        Have questions or want to discuss further? Speak directly with our team.
      </p>
      <a
        id="call-clarification"
        href={PHONE_LINK}
        onClick={onCallClick}
        className="font-display flex items-center justify-center gap-2 w-full min-h-[52px] px-4 py-3 rounded-[10px] bg-[#073763] text-white no-underline font-bold text-[18px] leading-[1.2] transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[0.99] focus:outline-none focus-visible:outline-[3px] focus-visible:outline-[#ffb000] focus-visible:outline-offset-2"
      >
        <Phone className="w-[22px] h-[22px] shrink-0" aria-hidden="true" />
        <span>Call Now</span>
      </a>
    </section>
  );
}
