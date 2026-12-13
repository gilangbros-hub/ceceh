// The birthday letter lives in letter.md (plain text Gilang edits). This turns it into tappable lines.

export interface Line {
  text: string;
  /** A blank line came before it: start a new paragraph. */
  gap: boolean;
  /** A [jeda] marker came before it: hold taps a little longer before this line. */
  pause: boolean;
}

export interface Letter {
  use: string;
  versions: Record<string, Line[]>;
}

export function parseLetter(md: string): Letter {
  const clean = md.replace(/<!--[\s\S]*?-->/g, '').replace(/\r/g, '');
  const versions: Record<string, Line[]> = {};
  let use = '';
  let cur: Line[] | null = null;
  let gap = false;
  let pause = false;
  for (const raw of clean.split('\n')) {
    const line = raw.trim();
    const pick = /^pakai:\s*(\S+)/i.exec(line);
    if (pick && !cur) {
      use = pick[1].toLowerCase();
      continue;
    }
    const head = /^##\s+(.+)$/.exec(line);
    if (head) {
      cur = versions[head[1].trim().toLowerCase()] = [];
      gap = pause = false;
      continue;
    }
    if (!cur) continue;
    if (!line) {
      gap = cur.length > 0;
      continue;
    }
    if (/^\[jeda\]$/i.test(line)) {
      pause = true;
      continue;
    }
    cur.push({ text: line, gap, pause });
    gap = pause = false;
  }
  return { use, versions };
}

/** The version letter.md asks for, falling back to the first one. */
export function chosenLines(l: Letter): Line[] {
  return l.versions[l.use] ?? Object.values(l.versions)[0] ?? [];
}
