import { useEffect, useState } from 'react';
import { Button } from './Button';

export function ScrollToTopButton({ threshold = 320 }: { threshold?: number }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  if (!visible) return null;
  return (
    <div className="tsui-scroll-top">
      <Button variant="secondary" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        Back to top
      </Button>
    </div>
  );
}
