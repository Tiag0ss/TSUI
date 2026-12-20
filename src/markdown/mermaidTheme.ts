/**
 * Shared Mermaid theme + ELK config.
 * Colors follow the active TSUI tokens so diagrams match the current palette.
 */

export type MermaidTsuiInitOptions = {
  useMaxWidth?: boolean;
  background?: string;
};

function readToken(name: string, fallback: string): string {
  if (typeof document === 'undefined') return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

function isDarkTheme(): boolean {
  if (typeof document === 'undefined') return true;
  return document.documentElement.classList.contains('dark');
}

export function mermaidTsuiInit(options: MermaidTsuiInitOptions = {}) {
  const useMaxWidth = options.useMaxWidth ?? true;
  const background = options.background ?? 'transparent';
  const darkMode = isDarkTheme();
  const fontSans = readToken('--tsui-font-sans', 'ui-sans-serif, system-ui, sans-serif');
  const text = readToken('--tsui-text', darkMode ? '#e8eef6' : '#0f172a');
  const muted = readToken('--tsui-muted', darkMode ? '#8b98a8' : '#64748b');
  const panel = readToken('--tsui-panel', darkMode ? '#111820' : '#ffffff');
  const surface = readToken('--tsui-surface', darkMode ? '#0e141c' : '#f8fafc');
  const surface2 = readToken('--tsui-surface-2', darkMode ? '#1a2430' : '#eef2f7');
  const border = readToken('--tsui-border', darkMode ? '#243041' : '#e2e8f0');
  const borderStrong = readToken('--tsui-border-strong', darkMode ? '#334155' : '#cbd5e1');
  const accent = readToken('--tsui-accent', darkMode ? '#14b8a6' : '#0d9488');
  const accentSoft = readToken('--tsui-accent-soft', darkMode ? '#5eead4' : '#0f766e');

  return {
    startOnLoad: false as const,
    securityLevel: 'loose' as const,
    logLevel: 'fatal' as const,
    theme: 'base' as const,
    darkMode,
    fontFamily: fontSans,
    htmlLabels: true,
    layout: 'elk' as const,
    elk: {
      mergeEdges: false,
      nodePlacementStrategy: 'BRANDES_KOEPF' as const,
    },
    flowchart: {
      htmlLabels: true,
      curve: 'linear' as const,
      padding: 12,
      nodeSpacing: 50,
      rankSpacing: 55,
      diagramPadding: 10,
      wrappingWidth: 220,
      useMaxWidth,
    },
    sequence: {
      useMaxWidth,
      actorMargin: 50,
      messageMargin: 40,
    },
    themeVariables: {
      darkMode,
      background,
      fontFamily: fontSans,
      primaryColor: surface2,
      primaryTextColor: text,
      primaryBorderColor: accent,
      secondaryColor: panel,
      secondaryTextColor: text,
      secondaryBorderColor: borderStrong,
      tertiaryColor: surface,
      tertiaryTextColor: text,
      tertiaryBorderColor: border,
      mainBkg: surface2,
      nodeBorder: accent,
      clusterBkg: panel,
      clusterBorder: borderStrong,
      lineColor: accentSoft,
      textColor: text,
      titleColor: text,
      edgeLabelBackground: panel,
      noteBkgColor: panel,
      noteTextColor: text,
      noteBorderColor: borderStrong,
      actorBkg: surface2,
      actorBorder: accent,
      actorTextColor: text,
      signalColor: accentSoft,
      signalTextColor: text,
      labelBoxBkgColor: panel,
      labelBoxBorderColor: border,
      labelTextColor: muted,
      fontSize: '14px',
    },
  };
}

/** Ensure the diagram text asks for ELK (matches Synapse preview). */
export function withElkConfig(source: string): string {
  const trimmed = source.trim();
  if (/layout\s*:\s*elk\b/i.test(trimmed)) return trimmed;
  if (/^\s*---/.test(trimmed)) {
    return trimmed.replace(/^---\s*\n/, '---\nconfig:\n  layout: elk\n');
  }
  return `---\nconfig:\n  layout: elk\n---\n${trimmed}`;
}
