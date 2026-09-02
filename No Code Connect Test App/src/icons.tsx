// Hand-rolled inline SVG icons.
//
// The Code Connect Test App pulls these from the design system's <Icon>
// component. Here — with no design system to lean on — every glyph is drawn
// inline, the way Figma exports them when a file has no Code Connect mappings.
// Each icon is a 24×24 stroked path that inherits `currentColor`.

type IconProps = {
  size?: number;
  className?: string;
  strokeWidth?: number;
};

function svg(path: React.ReactNode) {
  return function IconComponent({ size = 24, className, strokeWidth = 1.75 }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        {path}
      </svg>
    );
  };
}

export const StarIcon = svg(
  <path d="M12 3l2.6 5.3 5.9.85-4.25 4.15 1 5.85L12 16.75 6.75 19.5l1-5.85L3.5 9.5l5.9-.85z" />,
);

export const CheckCircleIcon = svg(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 12.2l2.3 2.3 4.7-4.9" />
  </>,
);

export const EditIcon = svg(
  <>
    <path d="M4 20h4l10-10a2.1 2.1 0 0 0-3-3L5 17z" />
    <path d="M14 6l3 3" />
  </>,
);

export const ProfileIcon = svg(
  <>
    <circle cx="12" cy="8.5" r="3.5" />
    <path d="M5 20a7 7 0 0 1 14 0" />
  </>,
);

export const CalendarIcon = svg(
  <>
    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
    <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" />
  </>,
);

export const SettingsIcon = svg(
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2.5v2.2M12 19.3v2.2M4.2 7l1.9 1.1M17.9 15.9l1.9 1.1M4.2 17l1.9-1.1M17.9 8.1l1.9-1.1" />
  </>,
);

export const SearchIcon = svg(
  <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4 4" />
  </>,
);

export const ChevronDownIcon = svg(<path d="M6 9.5l6 6 6-6" />);

export const ChevronUpIcon = svg(<path d="M6 14.5l6-6 6 6" />);

export const InfoIcon = svg(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </>,
);

export const InfoBoldIcon = svg(
  <>
    <circle cx="12" cy="12" r="9" fill="currentColor" stroke="none" />
    <path d="M12 11v5M12 8h.01" stroke="#191c20" />
  </>,
);

export const PlusIcon = svg(<path d="M12 5v14M5 12h14" />);

export const CloseIcon = svg(<path d="M6 6l12 12M18 6L6 18" />);

export const ArrowRightIcon = svg(<path d="M5 12h13M13 6l6 6-6 6" />);

// --- Stat-card glyphs ---

export const LayersIcon = svg(
  <>
    <path d="M12 3l8 4.5-8 4.5-8-4.5z" />
    <path d="M4 12l8 4.5 8-4.5M4 16.5l8 4.5 8-4.5" />
  </>,
);

export const EyeIcon = svg(
  <>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
    <circle cx="12" cy="12" r="3" />
  </>,
);

export const XCircleIcon = svg(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M9 9l6 6M15 9l-6 6" />
  </>,
);

export const ChecklistIcon = svg(
  <>
    <path d="M9 6h11M9 12h11M9 18h11" />
    <path d="M4 5.5l1.2 1.2L7.5 4.3M4 11.5l1.2 1.2 2.3-2.4M4 17.5l1.2 1.2 2.3-2.4" strokeWidth={1.5} />
  </>,
);

export const TrendUpIcon = svg(
  <>
    <path d="M4 15l5-5 3.5 3.5L20 6" />
    <path d="M15 6h5v5" />
  </>,
);

export const TrendDownIcon = svg(
  <>
    <path d="M4 9l5 5 3.5-3.5L20 18" />
    <path d="M15 18h5v-5" />
  </>,
);

// Verified / done badge — a scalloped seal with a check.
export const VerifiedBadgeIcon = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 1.5l2.4 1.9 3-.5 1.3 2.8 2.8 1.3-.5 3 1.9 2.4-1.9 2.4.5 3-2.8 1.3-1.3 2.8-3-.5L12 22.5l-2.4-1.9-3 .5-1.3-2.8-2.8-1.3.5-3L1.1 12l1.9-2.4-.5-3 2.8-1.3 1.3-2.8 3 .5z"
      fill="#2f6bff"
    />
    <path d="M8.5 12.3l2.4 2.4 4.6-4.9" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);
