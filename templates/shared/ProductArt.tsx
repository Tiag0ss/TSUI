type ArtKind = 'buds' | 'headphones' | 'mic' | 'lamp' | 'stand' | 'keyboard' | 'mat' | 'watch' | 'band';

function Glyph({ kind }: { kind: ArtKind }) {
  if (kind === 'buds') {
    return (
      <svg viewBox="0 0 160 120" className="tpl-product-svg">
        <ellipse cx="52" cy="62" rx="18" ry="26" />
        <ellipse cx="108" cy="62" rx="18" ry="26" />
        <rect x="44" y="78" width="16" height="22" rx="8" />
        <rect x="100" y="78" width="16" height="22" rx="8" />
      </svg>
    );
  }
  if (kind === 'headphones') {
    return (
      <svg viewBox="0 0 160 120" className="tpl-product-svg">
        <path d="M40 70c0-28 16-46 40-46s40 18 40 46" fill="none" stroke="currentColor" strokeWidth="10" />
        <rect x="30" y="64" width="22" height="34" rx="8" />
        <rect x="108" y="64" width="22" height="34" rx="8" />
      </svg>
    );
  }
  if (kind === 'mic') {
    return (
      <svg viewBox="0 0 160 120" className="tpl-product-svg">
        <rect x="66" y="18" width="28" height="52" rx="14" />
        <path d="M50 62c0 18 12 30 30 30s30-12 30-30" fill="none" stroke="currentColor" strokeWidth="6" />
        <rect x="76" y="90" width="8" height="14" />
        <rect x="62" y="102" width="36" height="6" rx="3" />
      </svg>
    );
  }
  if (kind === 'lamp') {
    return (
      <svg viewBox="0 0 160 120" className="tpl-product-svg">
        <path d="M48 28h64l-10 28H58z" />
        <rect x="76" y="56" width="8" height="36" />
        <ellipse cx="80" cy="98" rx="28" ry="8" />
      </svg>
    );
  }
  if (kind === 'stand') {
    return (
      <svg viewBox="0 0 160 120" className="tpl-product-svg">
        <path d="M38 86 62 34h36l24 52" fill="none" stroke="currentColor" strokeWidth="8" />
        <rect x="48" y="28" width="64" height="10" rx="3" />
        <rect x="34" y="86" width="92" height="10" rx="3" />
      </svg>
    );
  }
  if (kind === 'keyboard') {
    return (
      <svg viewBox="0 0 160 120" className="tpl-product-svg">
        <rect x="24" y="38" width="112" height="48" rx="8" />
        <rect x="34" y="48" width="12" height="8" rx="2" fill="var(--tsui-bg)" />
        <rect x="52" y="48" width="12" height="8" rx="2" fill="var(--tsui-bg)" />
        <rect x="70" y="48" width="12" height="8" rx="2" fill="var(--tsui-bg)" />
        <rect x="88" y="48" width="12" height="8" rx="2" fill="var(--tsui-bg)" />
        <rect x="106" y="48" width="18" height="8" rx="2" fill="var(--tsui-bg)" />
        <rect x="40" y="64" width="80" height="8" rx="2" fill="var(--tsui-bg)" />
      </svg>
    );
  }
  if (kind === 'mat') {
    return (
      <svg viewBox="0 0 160 120" className="tpl-product-svg">
        <rect x="22" y="34" width="116" height="54" rx="10" />
        <rect x="34" y="46" width="40" height="28" rx="4" opacity="0.35" />
      </svg>
    );
  }
  if (kind === 'watch') {
    return (
      <svg viewBox="0 0 160 120" className="tpl-product-svg">
        <rect x="70" y="10" width="20" height="22" rx="4" />
        <rect x="70" y="88" width="20" height="22" rx="4" />
        <rect x="54" y="30" width="52" height="60" rx="16" />
        <circle cx="80" cy="60" r="16" fill="var(--tsui-bg)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 120" className="tpl-product-svg">
      <rect x="58" y="18" width="44" height="84" rx="22" />
      <rect x="70" y="36" width="20" height="8" rx="4" fill="var(--tsui-bg)" />
    </svg>
  );
}

export function ProductArt({ hue, kind, label }: { hue: number; kind: ArtKind; label: string }) {
  return (
    <div className="tpl-product-art" style={{ ['--art-hue' as string]: String(hue) }} aria-hidden>
      <span className="tpl-product-art-glow" />
      <Glyph kind={kind} />
      <span className="tpl-product-art-label">{label}</span>
    </div>
  );
}
