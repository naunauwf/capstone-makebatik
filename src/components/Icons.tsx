import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function HomeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M11.3 3.3a1 1 0 0 1 1.4 0l8 7.5a1 1 0 0 1-.7 1.7H19v7.5a1 1 0 0 1-1 1h-4.5v-5.5h-3V21H6a1 1 0 0 1-1-1v-7.5H4a1 1 0 0 1-.7-1.7l8-7.5Z" />
    </svg>
  );
}

export function WandSparkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m14.5 6.5 3 3" />
      <path d="M5 19 16.5 7.5a1.4 1.4 0 0 1 2 2L7 21a1.4 1.4 0 0 1-2-2Z" />
      <path d="M18.5 3.5v2.2M17.4 4.6h2.2" />
      <path d="M9.5 4.5v2M8.5 5.5h2" />
    </svg>
  );
}

export function WandSolidIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" {...props}>
      <path
        d="M9.5 27.5 23.2 13.8a1.9 1.9 0 0 1 2.7 2.7L12.2 30.2a1.9 1.9 0 0 1-2.7-2.7Z"
        fill="currentColor"
      />
      <path d="M22.2 14.8 25 17.6" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M25.5 7v4M23.5 9h4M15.5 8v3M14 9.5h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.8-3.8" />
    </svg>
  );
}

export function BookOpenIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v17H4.5A2.5 2.5 0 0 0 2 22V5.5Z" />
      <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v17h7.5A2.5 2.5 0 0 1 22 22V5.5Z" />
    </svg>
  );
}

export function BookSolidIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M5 8.5A2.5 2.5 0 0 1 7.5 6H17v23.5c-1.8-.9-4.1-1.5-6.5-1.5H7.5A2.5 2.5 0 0 0 5 30V8.5Z" />
      <path d="M31 8.5A2.5 2.5 0 0 0 28.5 6H19v23.5c1.8-.9 4.1-1.5 6.5-1.5h3A2.5 2.5 0 0 1 31 30V8.5Z" />
    </svg>
  );
}

export function CubeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" {...props}>
      <path
        d="M14 3.5 23.5 8.8v10.4L14 24.5 4.5 19.2V8.8L14 3.5Z"
        fill="#14213D"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M14 14 23.5 8.8M14 14 4.5 8.8M14 14v10.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CubeSolidIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" {...props}>
      <path d="M18 4 30 10.6v14.8L18 32 6 25.4V10.6L18 4Z" fill="currentColor" />
      <path d="M18 18 30 10.6M18 18 6 10.6M18 18v14" stroke="#FDF7F2" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function ChartLineIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 4v16h16" />
      <path d="m7.5 14.5 4-4 3.5 3 4.5-6" />
    </svg>
  );
}

export function HistoryIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 20.4s-7.5-4.8-9.3-9.3C1.4 7.7 3.7 4 7.3 4c2.1 0 3.7 1.1 4.7 2.6C13 5.1 14.6 4 16.7 4c3.6 0 5.9 3.7 4.6 7.1-1.8 4.5-9.3 9.3-9.3 9.3Z" />
    </svg>
  );
}

export function HelpCircleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9.2" />
      <path d="M9.6 9.4a2.6 2.6 0 0 1 4.9 1c0 1.6-2.5 2.1-2.5 3.6" />
      <circle cx="12" cy="17.2" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ChatBubbleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h9A2.5 2.5 0 0 1 18 5.5v5A2.5 2.5 0 0 1 15.5 13H9l-4 3.5V13a2.5 2.5 0 0 1-1-2V5.5Z" />
      <path d="M18 9h.5A2.5 2.5 0 0 1 21 11.5v5a2.5 2.5 0 0 1-2.5 2.5H17v2.5L13.5 19H10a2.5 2.5 0 0 1-2.4-1.8" />
    </svg>
  );
}

export function SettingsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  );
}

export function BellIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2.5a1.5 1.5 0 0 1 1.5 1.5v.35A6.5 6.5 0 0 1 18.5 10.6v4.05l1.35 1.8a.9.9 0 0 1-.72 1.45H4.87a.9.9 0 0 1-.72-1.45l1.35-1.8V10.6a6.5 6.5 0 0 1 5-6.25V4A1.5 1.5 0 0 1 12 2.5Zm-2.6 16.9h5.2a2.6 2.6 0 0 1-5.2 0Z" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

export function EllipsisVerticalIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <circle cx="8" cy="3" r="1.4" />
      <circle cx="8" cy="8" r="1.4" />
      <circle cx="8" cy="13" r="1.4" />
    </svg>
  );
}

export function ImageBoxIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="4.5" y="4.5" width="27" height="27" rx="4.5" />
      <circle cx="12.5" cy="13" r="2.2" fill="currentColor" stroke="none" />
      <path d="m5.5 25.5 7.5-7.5 5 5 4.5-4.5 8 8" />
    </svg>
  );
}

export function InfoCircleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="10" cy="10" r="8" />
      <path d="M10 9v4.5" />
      <circle cx="10" cy="6.2" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FlowerBadgeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="currentColor" aria-hidden="true" {...props}>
      <circle cx="14" cy="7.2" r="4.2" opacity="0.35" />
      <circle cx="20.4" cy="11.8" r="4.2" opacity="0.35" />
      <circle cx="18" cy="19.3" r="4.2" opacity="0.35" />
      <circle cx="10" cy="19.3" r="4.2" opacity="0.35" />
      <circle cx="7.6" cy="11.8" r="4.2" opacity="0.35" />
      <circle cx="14" cy="14" r="4" fill="#FAF4EE" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function UploadIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 15V4" />
      <path d="m7.5 8.5 4.5-4.5 4.5 4.5" />
      <path d="M4 16.5v2A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5v-2" />
    </svg>
  );
}

export function EditFillIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="m16.9 3.6 3.5 3.5a1.5 1.5 0 0 1 0 2.1L9.6 20H5v-4.6L15.8 3.6a1.5 1.5 0 0 1 1.1-.4c.4 0 .8.15 1.1.4ZM14.4 7l2.6 2.6" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" {...props}>
      <path d="m4 4 8 8M12 4l-8 8" />
    </svg>
  );
}

export function StyleFlowerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" {...props}>
      <ellipse cx="12" cy="6.5" rx="2.3" ry="3.5" />
      <ellipse cx="16.8" cy="9.2" rx="2.3" ry="3.5" transform="rotate(60 16.8 9.2)" />
      <ellipse cx="16.8" cy="14.8" rx="2.3" ry="3.5" transform="rotate(120 16.8 14.8)" />
      <ellipse cx="12" cy="17.5" rx="2.3" ry="3.5" />
      <ellipse cx="7.2" cy="14.8" rx="2.3" ry="3.5" transform="rotate(60 7.2 14.8)" />
      <ellipse cx="7.2" cy="9.2" rx="2.3" ry="3.5" transform="rotate(120 7.2 9.2)" />
    </svg>
  );
}

export function LeafStrokeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M18.5 5.5C12 5.5 7 9.8 7 15.8c0 1.4.4 2.5 1.2 3.2 4.8.5 9.8-3.5 10.3-13.5Z" />
      <path d="M6.5 19.5c2.2-3 5-5.6 8.5-7.8" />
    </svg>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 4v11.5" />
      <path d="m7.5 11.5 4.5 4.5 4.5-4.5" />
      <path d="M5 19.5h14" />
    </svg>
  );
}

export function SaveBoxIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="4" y="4" width="16" height="16" rx="2.5" />
      <path d="M9 4v7l3-2 3 2V4" />
    </svg>
  );
}

export function RefreshIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M19.5 11a7.5 7.5 0 0 0-13.2-4.8L4.5 8" />
      <path d="M4.5 4v4h4" />
      <path d="M4.5 13a7.5 7.5 0 0 0 13.2 4.8l1.8-1.8" />
      <path d="M19.5 20v-4h-4" />
    </svg>
  );
}

export function LampIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M9 17.5h6" />
      <path d="M10 20.5h4" />
      <path d="M12 3.5a6 6 0 0 0-3.8 10.6c.7.6 1.2 1.5 1.3 2.4h5c.1-.9.6-1.8 1.3-2.4A6 6 0 0 0 12 3.5Z" />
    </svg>
  );
}

export function FolderOpenIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M3.5 6.5A2 2 0 0 1 5.5 4.5H9l2 2h7.5a2 2 0 0 1 2 2v1H3.5v-3Z" />
      <path d="M3.5 9.5h17l-1.4 8a2 2 0 0 1-2 1.5H6.9a2 2 0 0 1-2-1.5l-1.4-8Z" />
      <path d="M9.5 14h5" />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M9 15.5s4.8-4.3 4.8-8a4.8 4.8 0 1 0-9.6 0c0 3.7 4.8 8 4.8 8Z" />
      <circle cx="9" cy="7.5" r="1.8" />
    </svg>
  );
}

export function LayersIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </svg>
  );
}

export function FilterFunnelIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 5h16l-6.2 7.2v5.3l-3.6 1.8v-7.1L4 5Z" />
    </svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m10 3.5-4.5 4.5 4.5 4.5" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m6 3.5 4.5 4.5L6 12.5" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M7.5 3v4M16.5 3v4M3.5 9.5h17" />
    </svg>
  );
}

export function PictureIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <circle cx="8.5" cy="9.5" r="1.5" fill="currentColor" stroke="none" />
      <path d="m4 17 4.5-4.5 3.5 3.5 3-3 5 4" />
    </svg>
  );
}

export function ExpandIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M15 4h5v5M9 20H4v-5M20 4l-6 6M4 20l6-6" />
    </svg>
  );
}

export function Rotate360Icon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M20 12a8 8 0 1 1-2.4-5.7" />
      <path d="M20 4v4.5h-4.5" />
    </svg>
  );
}

export function ZoomOutIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.8-3.8M8 11h6" />
    </svg>
  );
}

export function ZoomInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.8-3.8M8 11h6M11 8v6" />
    </svg>
  );
}

export function UserIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m4.5 7 7.5 5.5L19.5 7" />
    </svg>
  );
}

export function BriefcaseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3.5" y="7.5" width="17" height="12" rx="2.5" />
      <path d="M8.5 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5v2" />
    </svg>
  );
}

export function CameraIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4.5 8.5A2 2 0 0 1 6.5 6.5h2l1.5-2h4l1.5 2h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-9Z" />
      <circle cx="12" cy="13" r="3.2" />
    </svg>
  );
}

export function UsersGroupIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM2.5 18.2c0-2.7 2.7-4.7 6-4.7s6 2 6 4.7V19h-12v-.8Zm13.2-4.6c3 0 5.8 1.7 5.8 4.2v1.2h-4.7v-.9c0-1.7-.7-3.2-1.8-4.3.2-.1.5-.2.7-.2Z" />
    </svg>
  );
}

export function UsersOutlineIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="9" r="3" />
      <path d="M7.5 18a4.5 4.5 0 0 1 9 0" />
      <path d="M5.5 7.5a2.5 2.5 0 0 0 0 4.5M18.5 7.5a2.5 2.5 0 0 1 0 4.5" />
      <path d="M4 17.5a3.5 3.5 0 0 1 2.2-3.2M20 17.5a3.5 3.5 0 0 0-2.2-3.2" />
    </svg>
  );
}

export function FlowerOutlineIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="2.2" />
      <path d="M12 9.8C10.5 6.8 10 4 12 4s1.5 2.8 0 5.8Z" />
      <path d="M12 14.2C10.5 17.2 10 20 12 20s1.5-2.8 0-5.8Z" />
      <path d="M9.8 12C6.8 10.5 4 10 4 12s2.8 1.5 5.8 0Z" />
      <path d="M14.2 12C17.2 10.5 20 10 20 12s-2.8 1.5-5.8 0Z" />
      <path d="M10.4 10.4C7.5 9.2 5.4 7 6.8 5.6s3.6.7 4.8 3.6Z" />
      <path d="M13.6 13.6c2.9 1.2 5 3.4 3.6 4.8s-3.6-.7-4.8-3.6Z" />
      <path d="M13.6 10.4c1.2-2.9 3.4-5 4.8-3.6s-.7 3.6-3.6 4.8Z" />
      <path d="M10.4 13.6C9.2 16.5 7 18.6 5.6 17.2s.7-3.6 3.6-4.8Z" />
    </svg>
  );
}

export function SparkleFourIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 3.5c.8 4.4 4.1 7.7 8.5 8.5-4.4.8-7.7 4.1-8.5 8.5-.8-4.4-4.1-7.7-8.5-8.5 4.4-.8 7.7-4.1 8.5-8.5Z" />
    </svg>
  );
}

export function InfinityIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M7.5 15.5a3.5 3.5 0 1 1 0-7c2.4 0 3.7 2.4 4.5 3.5.8 1.1 2.1 3.5 4.5 3.5a3.5 3.5 0 1 0 0-7c-2.4 0-3.7 2.4-4.5 3.5-.8 1.1-2.1 3.5-4.5 3.5Z" />
    </svg>
  );
}

export function BellOutlineIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M18 8.5a6 6 0 1 0-12 0c0 6-2.5 7.5-2.5 7.5h17S18 14.5 18 8.5Z" />
      <path d="M10.2 19a2 2 0 0 0 3.6 0" />
    </svg>
  );
}

export function LogoutDoorIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" />
      <path d="M14 16l4-4-4-4" />
      <path d="M9 12h9" />
    </svg>
  );
}

export function EllipsisHorizontalIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 12" fill="currentColor" aria-hidden="true" {...props}>
      <circle cx="4" cy="6" r="1.8" />
      <circle cx="10" cy="6" r="1.8" />
      <circle cx="16" cy="6" r="1.8" />
    </svg>
  );
}

export function EyeOutlineIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function BanIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m5.8 5.8 12.4 12.4" />
    </svg>
  );
}

export function PencilLineIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 20h4.2L19.4 8.8a1.8 1.8 0 0 0 0-2.6l-1.6-1.6a1.8 1.8 0 0 0-2.6 0L4 15.8V20Z" />
      <path d="m13.5 6.3 4.2 4.2" />
    </svg>
  );
}

export function TrashIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 7h16" />
      <path d="M9.5 7V4.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V7" />
      <path d="M6.5 7l1 12.5a1.5 1.5 0 0 0 1.5 1.4h6a1.5 1.5 0 0 0 1.5-1.4L17.5 7" />
      <path d="M10 11.2v5.5M14 11.2v5.5" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m4.5 10.5 3.6 3.6 7.4-7.8" />
    </svg>
  );
}

export function CheckCircleOutlineIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.2 12.2 2.5 2.6 5.1-5.4" />
    </svg>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
    </svg>
  );
}

export function EyeOffOutlineIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M10.7 5.6A9.8 9.8 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3.2 4.1" />
      <path d="M6.4 6.4A17 17 0 0 0 2.5 12S6 18.5 12 18.5a9.4 9.4 0 0 0 4.3-1" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
      <path d="m3 3 18 18" />
    </svg>
  );
}

export function CubeOutlineIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 2.8 20.5 7.5v9L12 21.2 3.5 16.5v-9L12 2.8Z" />
      <path d="M12 12 20.5 7.5M12 12 3.5 7.5M12 12v9.2" />
    </svg>
  );
}

export function HeadsetIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 13a8 8 0 0 1 16 0" />
      <rect x="3" y="12.5" width="4" height="6" rx="1.8" />
      <rect x="17" y="12.5" width="4" height="6" rx="1.8" />
      <path d="M19 18.5a3 3 0 0 1-3 3h-3" />
    </svg>
  );
}

export function ShirtOutlineIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M8.5 4.5 4 7l-1.5 4L6 12.5V20h12v-7.5l3.5-1.5L20 7l-4.5-2.5L12 7 8.5 4.5Z" />
    </svg>
  );
}

export function ShieldExclamationIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M10 1.8a8.2 8.2 0 1 0 0 16.4 8.2 8.2 0 0 0 0-16.4Zm0 4a.9.9 0 0 1 .9.9v4a.9.9 0 1 1-1.8 0v-4a.9.9 0 0 1 .9-.9Zm0 8.2a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
    </svg>
  );
}
