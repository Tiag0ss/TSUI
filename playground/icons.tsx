import type { ReactNode } from 'react';

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      {children}
    </svg>
  );
}

export const icons = {
  overview: (
    <Svg>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </Svg>
  ),
  forms: (
    <Svg>
      <path d="M4 6h16M4 12h10M4 18h13" />
    </Svg>
  ),
  overlays: (
    <Svg>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="M4 9h16" />
    </Svg>
  ),
  markdown: (
    <Svg>
      <path d="M5 5h14v14H5z" />
      <path d="M8 15V9l2.5 3L13 9v6M16 9v6" />
    </Svg>
  ),
  kanban: (
    <Svg>
      <rect x="3" y="4" width="5" height="16" rx="1" />
      <rect x="10" y="4" width="5" height="10" rx="1" />
      <rect x="17" y="4" width="4" height="13" rx="1" />
    </Svg>
  ),
  gantt: (
    <Svg>
      <path d="M4 7h10M4 12h16M4 17h8" />
    </Svg>
  ),
  timeline: (
    <Svg>
      <circle cx="6" cy="6" r="2" />
      <circle cx="6" cy="12" r="2" />
      <circle cx="6" cy="18" r="2" />
      <path d="M11 6h9M11 12h7M11 18h8" />
    </Svg>
  ),
  icons: (
    <Svg>
      <circle cx="7" cy="7" r="2.2" />
      <rect x="13.2" y="4.8" width="4.6" height="4.6" rx="0.8" />
      <path d="M5.2 16.8 7 13.6l1.8 3.2z" />
      <path d="M13.4 14.2h4.4M15.6 12v4.4" />
    </Svg>
  ),
  feedback: (
    <Svg>
      <path d="M12 9v4M12 17h.01" />
      <path d="M10.3 4.7 2.8 18a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.7a2 2 0 0 0-3.4 0Z" />
    </Svg>
  ),
};
