import { avatarHue, avatarInitials } from './UserAvatar';

export function Avatar({
  src,
  alt,
  name,
  size = 'md',
}: {
  src?: string;
  alt?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  if (src) {
    return <img className={`tsui-avatar tsui-avatar-${size} tsui-avatar-img`} src={src} alt={alt ?? name} />;
  }
  const hue = avatarHue(name);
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
