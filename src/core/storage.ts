// Progress lives in one localStorage key, one slot per phase.
// Private mode or blocked storage falls back to memory: the game still runs, it just can't resume.

const KEY = 'ceceh:v1';
const VERSION = 1;

interface Root {
  version: number;
  slots: Record<string, unknown>;
}

let memory: Root = { version: VERSION, slots: {} };

function read(): Root {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return memory;
    const parsed = JSON.parse(raw) as Root;
    if (parsed?.version !== VERSION || typeof parsed.slots !== 'object') return { version: VERSION, slots: {} };
    return parsed;
  } catch {
    return memory;
  }
}

function write(root: Root) {
  memory = root;
  try {
    localStorage.setItem(KEY, JSON.stringify(root));
  } catch {
    /* memory fallback already updated */
  }
}

export function loadSlot<T>(id: string): T | undefined {
  return read().slots[id] as T | undefined;
}

export function saveSlot<T>(id: string, data: T) {
  const root = read();
  root.slots[id] = data;
  write(root);
}

export function resetAll() {
  memory = { version: VERSION, slots: {} };
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* nothing to clear */
  }
}
