export function BrandMark({
  className = 'h-6 w-6',
  color = 'currentColor',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="6" height="6" fill={color} />
      <rect x="9" y="2" width="6" height="6" fill={color} />
      <rect x="16" y="2" width="6" height="6" fill={color} />
      <rect x="2" y="9" width="6" height="6" fill={color} />
      <rect x="16" y="9" width="6" height="6" fill={color} opacity="0.9" />
      <rect x="2" y="16" width="6" height="6" fill={color} />
      <rect x="9" y="16" width="6" height="6" fill={color} opacity="0.9" />
      <rect x="2" y="23" width="6" height="3" fill={color} />
      <rect x="20" y="20" width="6" height="6" fill={color} opacity="0.45" />
    </svg>
  );
}

export function PillarIcon({
  kind,
  className = 'h-7 w-7',
}: {
  kind: 'see' | 'test' | 'act';
  className?: string;
}) {
  if (kind === 'see') {
    return (
      <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <rect x="6" y="6" width="16" height="16" stroke="currentColor" strokeWidth="2" />
        <rect x="11" y="11" width="6" height="6" fill="currentColor" />
        <rect x="13" y="2" width="2" height="4" fill="currentColor" />
        <rect x="13" y="22" width="2" height="4" fill="currentColor" />
        <rect x="2" y="13" width="4" height="2" fill="currentColor" />
        <rect x="22" y="13" width="4" height="2" fill="currentColor" />
      </svg>
    );
  }
  if (kind === 'test') {
    return (
      <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <path d="M5 5H23V23H5V5Z" stroke="currentColor" strokeWidth="2" />
        <path d="M10 14L13 17L19 11" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path d="M14 3V25M3 14H25" stroke="currentColor" strokeWidth="2" />
      <rect x="10" y="10" width="8" height="8" fill="#06090B" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function CapabilityIcon({
  icon,
  className = 'h-7 w-7',
}: {
  icon: 'asm' | 'aev' | 'ptaas' | 'rbvm' | 'rem' | 'compliance';
  className?: string;
}) {
  switch (icon) {
    case 'asm':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="20" height="20" stroke="currentColor" strokeWidth="1.8" />
          <path d="M14 8L10 15H15L14 20L18 13H13L14 8Z" fill="currentColor" />
        </svg>
      );
    case 'aev':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M4 10V4H10M24 10V4H18M4 18V24H10M24 18V24H18" stroke="currentColor" strokeWidth="1.8" />
          <rect x="11" y="11" width="6" height="6" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'ptaas':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M6 19L14 7L22 19H6Z" stroke="currentColor" strokeWidth="1.8" />
          <rect x="12.5" y="13" width="3" height="3" fill="currentColor" />
        </svg>
      );
    case 'rbvm':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M5 5L11 11M23 5L17 11M5 23L11 17M23 23L17 17" stroke="currentColor" strokeWidth="1.8" />
          <rect x="12" y="12" width="4" height="4" fill="currentColor" />
        </svg>
      );
    case 'rem':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="16" width="5" height="8" stroke="currentColor" strokeWidth="1.8" />
          <rect x="11.5" y="11" width="5" height="13" stroke="currentColor" strokeWidth="1.8" />
          <rect x="19" y="5" width="5" height="19" fill="currentColor" />
        </svg>
      );
    case 'compliance':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M14 4L23 8V14.5C23 19.6 19.2 23.4 14 25C8.8 23.4 5 19.6 5 14.5V8L14 4Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10.5 14.2L13 16.7L18 11.5" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
}
