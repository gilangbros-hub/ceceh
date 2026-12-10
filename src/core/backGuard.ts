import { useEffect, useRef } from 'preact/hooks';

// The game never changes the URL. Instead it keeps one "guard" history entry above the page:
// a back press (button or iOS edge swipe) pops the guard, the innermost handler decides what
// happens, and the guard is put back. With no handler registered the guard isn't armed, so
// back simply leaves the site.

type Handler = () => void;
const stack: { current: Handler }[] = [];
let armed = false;

export function armGuard() {
  if (armed || stack.length === 0) return;
  try {
    history.pushState({ cecehGuard: true }, '');
    armed = true;
  } catch {
    /* ignore */
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    armed = false;
    const top = stack[stack.length - 1];
    if (!top) return;
    top.current();
    armGuard();
  });
}

/** Register what back does while this component is mounted. Innermost (last mounted) wins. */
export function useBackHandler(fn: Handler) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    const entry = { current: () => ref.current() };
    stack.push(entry);
    armGuard();
    return () => {
      const i = stack.indexOf(entry);
      if (i >= 0) stack.splice(i, 1);
    };
  }, []);
}
