export function avatarHue(seed: string | number): number {
  const s = String(seed);
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % 360;
}

export function avatarInitials(name: string): string {
  const parts = String(name || '')
    .trim()
    .split(/[\s._-]+/)
    .filter(Boolean);
  if (!parts.length) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function Avatar({
  src,
  alt,
  name,
  userId,
  size = 'md',
}: {
  src?: string;
  alt?: string;
  name: string;
  userId?: string | number;
  size?: 'sm' | 'md' | 'lg';
}) {
  if (src) {
    return <img className={`tsui-avatar tsui-avatar-${size} tsui-avatar-img`} src={src} alt={alt ?? name} />;
  }
  const hue = avatarHue(userId ?? name);
  return (
    <span
      className={`tsui-avatar tsui-avatar-${size}`}
      style={{
        background: `linear-gradient(145deg, hsl(${hue} 48% 42%), hsl(${(hue + 36) % 360} 52% 28%))`,
      }}
      aria-hidden={!alt}
      aria-label={alt}
    >
      {avatarInitials(name)}
    </span>
  );
}
