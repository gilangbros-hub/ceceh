import { useEffect, useState } from 'preact/hooks';

type Listener = (msg: string) => void;
const listeners = new Set<Listener>();
let lastAt = 0;

/** Shows a short toast. Calls within 3 s of the previous one are dropped. */
export function toast(msg: string) {
  const now = Date.now();
  if (now - lastAt < 3000) return;
  lastAt = now;
  listeners.forEach((l) => l(msg));
}

export function Toaster() {
  const [msg, setMsg] = useState<string | null>(null);
  const [key, setKey] = useState(0);
  useEffect(() => {
    let timer: number | undefined;
    const l: Listener = (m) => {
      setMsg(m);
      setKey((k) => k + 1);
      clearTimeout(timer);
      timer = window.setTimeout(() => setMsg(null), 2600);
    };
    listeners.add(l);
    return () => {
      listeners.delete(l);
      clearTimeout(timer);
    };
  }, []);
  if (!msg) return null;
  return (
    <div class="toast" role="status" key={key}>
      {msg}
    </div>
  );
}
