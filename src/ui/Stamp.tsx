import { useLayoutEffect, useRef } from 'preact/hooks';
import { stampIn } from '../core/motion';
import { sfx } from '../core/audio';

interface Props {
  text: string;
  tone?: 'red' | 'violet' | 'grey' | 'green' | 'yellow';
  rotate?: number;
  size?: 'm' | 'l' | 'xl';
  silent?: boolean;
}

/** Rubber stamp. Lands with a thud when mounted. */
export function Stamp({ text, tone = 'red', rotate = -8, size = 'l', silent }: Props) {
  const el = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    stampIn(el.current, rotate);
    if (!silent) sfx.stamp();
  }, [text]);
  return (
    <div ref={el} class={`stamp stamp--${tone} stamp--${size}`} style={{ transform: `rotate(${rotate}deg)` }}>
      {text}
    </div>
  );
}
