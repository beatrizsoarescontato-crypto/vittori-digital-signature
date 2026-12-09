import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function IconBase({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function EmailIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </IconBase>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M7.2 3.5 9.7 8 7.9 9.8a15.2 15.2 0 0 0 6.3 6.3l1.8-1.8 4.5 2.5-.8 3.1c-.2.7-.8 1.1-1.5 1.1A15.2 15.2 0 0 1 3 5.8c0-.7.4-1.3 1.1-1.5l3.1-.8Z" />
    </IconBase>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.25" cy="6.75" r=".65" />
    </IconBase>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.45L3 20.5l1.4-4.75A8.5 8.5 0 1 1 20.5 11.7Z" />
      <path d="M8.1 7.6c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.9c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4-.1.6.5 1 1.3 1.8 2.3 2.3.2.1.4.1.6-.1l.8-1c.2-.2.4-.3.7-.2l1.9.9c.3.1.4.3.4.5 0 .8-.4 1.5-1.1 1.8-.6.3-1.4.3-2.1.1-1.2-.3-2.4-.9-3.5-1.9-1-1-1.8-2.1-2.2-3.3-.3-.9-.2-1.9.4-2.9Z" />
    </IconBase>
  );
}
