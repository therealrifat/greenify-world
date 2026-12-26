import type { ReactNode } from "react";

import type { ProcessIllustrationKind } from "@/components/home/how-it-works-content";

type ProcessIllustrationProps = {
  kind: ProcessIllustrationKind;
  className?: string;
};

function RequestIllustration() {
  return (
    <>
      <circle cx="128" cy="28" r="18" fill="#DCFCE7" />
      <rect x="44" y="14" width="72" height="86" rx="10" fill="#FFFFFF" stroke="#16A34A" strokeWidth="3" />
      <rect x="62" y="8" width="36" height="12" rx="5" fill="#16A34A" />
      <rect x="56" y="34" width="48" height="5" rx="2.5" fill="#86EFAC" />
      <rect x="56" y="47" width="38" height="5" rx="2.5" fill="#BBF7D0" />
      <rect x="56" y="60" width="44" height="5" rx="2.5" fill="#BBF7D0" />
      <rect x="56" y="74" width="28" height="5" rx="2.5" fill="#BBF7D0" />
      <g className="animate-step-bob">
        <circle cx="126" cy="28" r="12" fill="#22C55E" />
        <path d="m120 28 4 4 8-9" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      <circle cx="24" cy="82" r="6" fill="#84CC16" opacity="0.6" />
    </>
  );
}

function ApprovalIllustration() {
  return (
    <>
      <circle cx="30" cy="30" r="14" fill="#DCFCE7" />
      <circle cx="134" cy="84" r="9" fill="#BBF7D0" />
      <path
        d="M80 12c14 0 26 6 34 15v24c0 24-14 40-34 48-20-8-34-24-34-48V27c8-9 20-15 34-15Z"
        fill="#FFFFFF"
        stroke="#16A34A"
        strokeWidth="3"
      />
      <path
        d="M80 22c10 0 19 4 25 11v18c0 18-10 31-25 38-15-7-25-20-25-38V33c6-7 15-11 25-11Z"
        fill="#DCFCE7"
      />
      <g className="animate-step-pop">
        <circle cx="80" cy="53" r="17" fill="#22C55E" />
        <path d="m71 53 6 6 12-13" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </>
  );
}

function CollectionIllustration() {
  return (
    <>
      <circle cx="26" cy="26" r="12" fill="#DCFCE7" />
      <g className="animate-pulse">
        <path d="M18 66h12M12 76h14" stroke="#86EFAC" strokeWidth="3" strokeLinecap="round" />
        <path d="M28 38h16" stroke="#86EFAC" strokeWidth="3" strokeLinecap="round" />
        <path d="M52 30h16" stroke="#BBF7D0" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="animate-step-drive">
        <path d="M22 50h66v30H22z" fill="#FFFFFF" stroke="#16A34A" strokeWidth="3" />
        <path d="M88 38h28l18 19v23H88z" fill="#22C55E" stroke="#16A34A" strokeWidth="3" strokeLinejoin="round" />
        <path d="M96 46h16v12H96z" fill="#DCFCE7" />
        <circle cx="46" cy="84" r="10" fill="#166534" />
        <circle cx="46" cy="84" r="4" fill="#FFFFFF" />
        <circle cx="114" cy="84" r="10" fill="#166534" />
        <circle cx="114" cy="84" r="4" fill="#FFFFFF" />
      </g>
    </>
  );
}

function PaymentIllustration() {
  return (
    <>
      <circle cx="132" cy="26" r="16" fill="#DCFCE7" />
      <rect x="20" y="34" width="96" height="58" rx="10" fill="#FFFFFF" stroke="#16A34A" strokeWidth="3" />
      <path d="M20 50h96" stroke="#16A34A" strokeWidth="3" />
      <rect x="32" y="62" width="20" height="14" rx="3" fill="#BBF7D0" />
      <rect x="60" y="66" width="40" height="5" rx="2.5" fill="#86EFAC" />
      <g className="animate-step-pop">
        <circle cx="124" cy="74" r="22" fill="#22C55E" />
        <path d="m114 74 7 7 14-15" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </>
  );
}

function RecyclingIllustration() {
  return (
    <>
      <circle cx="80" cy="54" r="38" fill="#DCFCE7" />
      <g className="animate-recycle-rotate">
        <path d="M80 24c12 0 23 6 29 15" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="m106 34 4 7-8 2" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M110 58c0 14-11 25-25 27" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="m88 84-7 3 1-8" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M61 79c-10-6-16-16-15-27" stroke="#84CC16" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="m49 55-3-8 8 1" stroke="#84CC16" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
      <rect x="34" y="92" width="26" height="12" rx="3" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2.5" />
      <rect x="67" y="92" width="26" height="12" rx="3" fill="#FFFFFF" stroke="#22C55E" strokeWidth="2.5" />
      <rect x="100" y="92" width="26" height="12" rx="3" fill="#FFFFFF" stroke="#84CC16" strokeWidth="2.5" />
    </>
  );
}

const ILLUSTRATIONS: Record<ProcessIllustrationKind, () => ReactNode> = {
  request: RequestIllustration,
  approval: ApprovalIllustration,
  collection: CollectionIllustration,
  payment: PaymentIllustration,
  recycling: RecyclingIllustration,
};

export function ProcessIllustration({ kind, className }: ProcessIllustrationProps) {
  const Illustration = ILLUSTRATIONS[kind];

  return (
    <svg
      viewBox="0 0 160 110"
      aria-hidden="true"
      className={className}
    >
      <Illustration />
    </svg>
  );
}
