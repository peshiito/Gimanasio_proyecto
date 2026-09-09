// Set de íconos propios, trazo simple, heredan color por currentColor.
// Evita depender de una librería de íconos externa para mantener el
// bundle chico y el estilo 100% consistente con la identidad del sitio.

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function Svg({ size = 24, className, children, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} {...props}>
      {children}
    </svg>
  );
}

export function DumbbellIcon(props) {
  return (
    <Svg {...props}>
      <path d="M6.5 8v8M4 9.5v5M17.5 8v8M20 9.5v5" />
      <path d="M8.5 12h7" strokeWidth="2.4" />
    </Svg>
  );
}

export function FlameIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 2.5c1 2.5-1.5 3.5-1.5 6a3.5 3.5 0 1 0 7 0c0-1-.4-1.8-1-2.5.2 1-.3 1.8-1 2-0.3-2.5-1.5-4-3.5-5.5Z" />
      <path d="M8 13a4 4 0 1 0 8 0c0-1.2-.5-2-1-2.7" />
    </Svg>
  );
}

export function UsersIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
      <path d="M16 8.2a2.6 2.6 0 1 1 0-5.1" />
      <path d="M15 14.3c2.4.4 4.5 2.3 4.5 4.7" />
    </Svg>
  );
}

export function HeartPulseIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12.5 20s-7-4.4-9-9C1.8 7.5 3.2 4.5 6.2 4c2-.3 3.4.8 4.3 2 .9-1.2 2.5-2.4 4.5-2 3 .5 4.3 3.5 2.7 7-.3.6-.6 1.2-1 1.8" />
      <path d="M4 13h3l1.5-3 2 5 1.5-3H21" />
    </Svg>
  );
}

export function MapPinIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.3" />
    </Svg>
  );
}

export function ClockIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </Svg>
  );
}

export function CheckIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 12.5 9.5 18 20 6.5" />
    </Svg>
  );
}

export function ChevronDownIcon(props) {
  return (
    <Svg {...props}>
      <path d="M5.5 8.5 12 15l6.5-6.5" />
    </Svg>
  );
}

export function ArrowRightIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </Svg>
  );
}

export function MenuIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  );
}

export function CloseIcon(props) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Svg>
  );
}

export function StarIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8Z" />
    </Svg>
  );
}

export function SaladIcon(props) {
  return (
    <Svg {...props}>
      <path d="M3.5 13.5h17a7.5 5.5 0 0 1-17 0Z" />
      <path d="M8 13.5c0-3.5 1.8-6 4-8M13 13.5c1-2.5 2.7-4 4.5-5" />
      <path d="M12 3v2.2" />
    </Svg>
  );
}

export function ShieldIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 3.5 19 6.3v5.2c0 4.6-3 7.5-7 9-4-1.5-7-4.4-7-9V6.3Z" />
      <path d="M9 12l2 2 4-4.5" />
    </Svg>
  );
}

export function InstagramIcon(props) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function WhatsAppIcon(props) {
  return (
    <Svg {...props} strokeWidth="1.4">
      <path d="M6.4 17.6 4 20l2.5-2.3A8 8 0 1 1 9.5 19Z" />
      <path d="M8.7 8.6c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .6.4.2.5.7 1.7.7 1.9.1.1.1.3 0 .4-.2.4-.4.6-.6.8-.2.2-.4.4-.2.8.3.5 1 1.3 2.1 1.9.5.3.8.2 1-.1.2-.2.5-.7.7-.9.2-.2.4-.2.6-.1.3.1 1.6.7 1.8.9.2.1.4.2.4.3 0 .3 0 .8-.3 1.3-.3.5-1.4 1-2 1-.6 0-1.6-.2-3.2-1.3-2-1.4-3.2-3.4-3.4-3.7-.1-.3-.9-1.4-.9-2.6 0-1.2.6-1.8.8-2Z" />
    </Svg>
  );
}

export function FacebookIcon(props) {
  return (
    <Svg {...props}>
      <path d="M14 21v-7h2.5l.5-3H14V9c0-.9.3-1.5 1.6-1.5H17V4.8c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4V11H8.5v3H11v7Z" />
    </Svg>
  );
}

export function TikTokIcon(props) {
  return (
    <Svg {...props}>
      <path d="M13.5 3v10.8a2.7 2.7 0 1 1-2-2.6" />
      <path d="M13.5 3c.3 2.2 1.9 3.8 4 4" />
    </Svg>
  );
}

export function BuildingIcon(props) {
  return (
    <Svg {...props}>
      <rect x="5" y="3.5" width="14" height="17" rx="1.5" />
      <path d="M9 8h.01M12 8h.01M15 8h.01M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01" strokeWidth="2.2" />
    </Svg>
  );
}

export function CarIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4.5 15.5 5.8 11a2 2 0 0 1 1.9-1.4h8.6a2 2 0 0 1 1.9 1.4l1.3 4.5" />
      <rect x="3.5" y="15.5" width="17" height="4" rx="1.3" />
      <circle cx="7.5" cy="19.5" r="1.3" />
      <circle cx="16.5" cy="19.5" r="1.3" />
    </Svg>
  );
}
