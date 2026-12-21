import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

type Props = { text: string; children: ReactNode };

export function Tooltip({ text, children }: Props) {
  const anchor = useRef<HTMLSpanElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useLayoutEffect(() => {
    if (!visible || !anchor.current || !bubble.current) return;
    const a = anchor.current.getBoundingClientRect();
    const b = bubble.current.getBoundingClientRect();
    let left = a.left + a.width / 2 - b.width / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - b.width - 8));
    let top = a.top - b.height - 8;
    if (top < 8) top = a.bottom + 8;
    setPosition({ top: top + window.scrollY, left: left + window.scrollX });
  }, [visible, text]);

  return (
    <span
      ref={anchor}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      {visible && (
        <span ref={bubble} role="tooltip" className="fn-tooltip" style={{ position: 'absolute', ...position }}>
          {text}
        </span>
      )}
    </span>
  );
}
