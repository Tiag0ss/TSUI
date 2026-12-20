import { useEffect } from 'react';

export function ImageLightbox({
  src,
  alt,
  onClose,
  closeLabel = 'Close',
}: {
  src: string | null;
  alt?: string;
  onClose: () => void;
  closeLabel?: string;
}) {
  useEffect(() => {
    if (!src) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [src, onClose]);

  if (!src) return null;
  return (
    <div className="tsui-lightbox" role="dialog" aria-modal="true" aria-label={alt || 'Image preview'} onClick={onClose}>
      <button type="button" className="tsui-btn tsui-btn-ghost" style={{ position: 'absolute', top: 16, right: 16 }} onClick={onClose}>
        {closeLabel}
      </button>
      <img src={src} alt={alt || ''} onClick={(event) => event.stopPropagation()} />
    </div>
  );
}
