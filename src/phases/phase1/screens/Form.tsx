import { useEffect, useRef, useState } from 'preact/hooks';
import { copy, MONTHS } from '../copy';
import { ANSWER, CITIES, YEARS, check, hintFor, isComplete, isJojoDate, showDot, type Field, type FormValue, type Saved } from '../logic';
import { Sheet } from '../../../ui/Sheet';
import { Button3D } from '../../../ui/Button3D';
import { Alarm } from '../../../ui/Alarm';
import { KtpCard } from './KtpCard';
import { shake, wait } from '../../../core/motion';
import { sfx } from '../../../core/audio';

interface Props {
  saved: Saved;
  update: (patch: Partial<Saved>) => void;
  onDone: () => void;
}

type Fake = null | 'salah' | 'punch' | 'skip';

export function Form({ saved, update, onDone }: Props) {
  const resumeAtPunch = saved.milestone === 'punch';
  const [value, setValue] = useState<FormValue>(resumeAtPunch ? { ...ANSWER } : {});
  const [sheet, setSheet] = useState<null | 'city' | 'date'>(null);
  const [jojo, setJojo] = useState(false);
  const [checking, setChecking] = useState(false);
  const [joke, setJoke] = useState<string | null>(null);
  const [bad, setBad] = useState<Field[]>([]);
  const [fake, setFake] = useState<Fake>(resumeAtPunch ? 'punch' : null);
  const [retryReady, setRetryReady] = useState(false);
  const paper = useRef<HTMLElement>(null);

  const locked = checking || fake !== null;
  const complete = isComplete(value);

  useEffect(() => {
    if (fake !== 'salah') return;
    setRetryReady(false);
    const t = setTimeout(() => setRetryReady(true), 800);
    return () => clearTimeout(t);
  }, [fake]);

  const setField = (patch: FormValue, fields: Field[]) => {
    setValue((v) => ({ ...v, ...patch }));
    setBad((b) => b.filter((f) => !fields.includes(f)));
    setJoke(null);
  };

  const pickCity = (city: string) => {
    sfx.pop();
    setField({ city }, ['city']);
    setSheet(null);
  };

  const pickDate = (day: number, month: number, year: number) => {
    setSheet(null);
    const changed: Field[] = [];
    if (day !== value.day || month !== value.month) changed.push('date');
    if (year !== value.year) changed.push('year');
    setField({ day, month, year }, changed);
    if (isJojoDate(day, month) && !saved.jojoTrollSeen) {
      update({ jojoTrollSeen: true });
      setJojo(true);
    }
  };

  const submit = async () => {
    if (!complete || locked) return;
    setChecking(true);
    setJoke(null);
    await wait(600);
    const verdict = check(value, saved);
    setChecking(false);
    if (!verdict.ok) {
      update(verdict.next);
      setBad(verdict.wrongFields);
      setJoke(verdict.joke ?? null);
      sfx.buzz();
      shake(paper.current);
      return;
    }
    if (!saved.fakeWrongSeen) {
      update({ fakeWrongSeen: true, milestone: 'punch' });
      setFake('salah');
      return;
    }
    sfx.success();
    setFake('skip');
    setTimeout(onDone, 1200);
  };

  const dateText =
    value.day && value.month && value.year ? `${value.day} ${MONTHS[value.month - 1]} ${value.year}` : null;
  const showJojoTag = saved.jojoTrollSeen && isJojoDate(value.day, value.month);
  const hint = (f: Field) => (bad.includes(f) || saved.wrong[f] >= 2 ? hintFor(f, saved) : null);

  return (
    <main class="desk">
      <section class={`paper form${fake === 'salah' || fake === 'punch' ? ' is-locked' : ''}`} ref={paper}>
        <header class="doc-head">
          <h1 class="doc-head__title">{copy.form.title}</h1>
          <p class="doc-head__sub">{copy.form.sub}</p>
        </header>

        <KtpCard value={value} doubted={showJojoTag} />

        <div class="field">
          <span class="field__label" id="lbl-city">{copy.form.cityLabel}</span>
          <button
            type="button"
            class={`field__input${bad.includes('city') ? ' is-bad' : ''}${value.city ? '' : ' is-empty'}`}
            aria-labelledby="lbl-city"
            disabled={locked}
            onClick={() => setSheet('city')}
          >
            {value.city ?? copy.form.cityPlaceholder}
          </button>
          {hint('city') && <p class="field__hint">{hint('city')}</p>}
        </div>

        <div class="field">
          <span class="field__label" id="lbl-date">{copy.form.dateLabel}</span>
          <button
            type="button"
            class={`field__input${bad.includes('date') || bad.includes('year') ? ' is-bad' : ''}${dateText ? '' : ' is-empty'}`}
            aria-labelledby="lbl-date"
            disabled={locked}
            onClick={() => setSheet('date')}
          >
            {dateText ?? copy.form.datePlaceholder}
          </button>
          {hint('date') && <p class="field__hint">{hint('date')}</p>}
          {hint('year') && <p class="field__hint">{hint('year')}</p>}
        </div>

        {joke && (
          <p class="scribble form__joke" role="alert">
            {joke}
          </p>
        )}

        <div class="form__submit">
          <Button3D block variant={complete ? 'primary' : 'secondary'} disabled={!complete || locked} onClick={submit}>
            {checking ? copy.form.checking : complete ? copy.form.submit : copy.form.submitEmpty}
          </Button3D>
        </div>
      </section>

      <CitySheet open={sheet === 'city'} current={value.city} dot={showDot('city', saved)} onPick={pickCity} onClose={() => setSheet(null)} />
      {sheet === 'date' && (
        <DateSheet value={value} saved={saved} onConfirm={pickDate} onClose={() => setSheet(null)} />
      )}

      {jojo && <Alarm stamp={copy.jojo.title} sub={copy.jojo.sub} minMs={600} autoMs={1500} onDismiss={() => setJojo(false)} />}

      {fake === 'salah' && (
        <Alarm stamp={copy.fake.title} sub={copy.fake.sub}>
          <div class="alarm__actions">
            <Button3D variant="ink" disabled={!retryReady} onClick={() => setFake('punch')}>
              {copy.fake.retry}
            </Button3D>
          </div>
        </Alarm>
      )}

      <Sheet open={fake === 'punch'} title={copy.punch.title}>
        <p class="scribble sheet__note">{saved.pickedThreeJan ? copy.punch.subPickedThreeJan : copy.punch.sub}</p>
        <Button3D block onClick={onDone}>
          {copy.punch.cta}
        </Button3D>
      </Sheet>

      {fake === 'skip' && (
        <div class="okbanner" role="status">
          {copy.fake.skip}
        </div>
      )}
    </main>
  );
}

function CitySheet({ open, current, dot, onPick, onClose }: { open: boolean; current?: string; dot: boolean; onPick: (c: string) => void; onClose: () => void }) {
  return (
    <Sheet open={open} title={copy.form.citySheet} onClose={onClose}>
      <div class="grid grid--2" role="listbox" aria-label={copy.form.citySheet}>
        {CITIES.map((c) => (
          <button
            type="button"
            role="option"
            aria-selected={c === current}
            key={c}
            class={`chip${c === current ? ' is-on' : ''}${dot && c === ANSWER.city ? ' has-dot' : ''}`}
            onClick={() => onPick(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <button type="button" class="sheet__cancel" onClick={onClose}>
        {copy.form.cancel}
      </button>
    </Sheet>
  );
}

type Tab = 'day' | 'month' | 'year';

function DateSheet({ value, saved, onConfirm, onClose }: { value: FormValue; saved: Saved; onConfirm: (d: number, m: number, y: number) => void; onClose: () => void }) {
  const [day, setDay] = useState(value.day);
  const [month, setMonth] = useState(value.month);
  const [year, setYear] = useState(value.year);
  const [tab, setTab] = useState<Tab>('day');
  const dot = showDot('date', saved);
  const dotYear = showDot('year', saved);

  const choose = (t: Tab, n: number) => {
    sfx.tick();
    if (t === 'day') {
      setDay(n);
      setTab('month');
    } else if (t === 'month') {
      setMonth(n);
      setTab('year');
    } else setYear(n);
  };

  const label = (t: Tab) =>
    t === 'day' ? (day ?? copy.form.tabs.day) : t === 'month' ? (month ? MONTHS[month - 1].slice(0, 3) : copy.form.tabs.month) : (year ?? copy.form.tabs.year);

  return (
    <Sheet open title={copy.form.dateSheet} onClose={onClose}>
      <div class="tabs" role="tablist">
        {(['day', 'month', 'year'] as Tab[]).map((t) => (
          <button type="button" role="tab" aria-selected={tab === t} key={t} class={`tabs__tab${tab === t ? ' is-on' : ''}`} onClick={() => setTab(t)}>
            <span class="tabs__name">{copy.form.tabs[t]}</span>
            <span class="tabs__value">{label(t)}</span>
          </button>
        ))}
      </div>
      {tab === 'day' && (
        <div class="grid grid--7">
          {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
            <button type="button" key={d} class={`chip chip--sq${d === day ? ' is-on' : ''}${dot && d === ANSWER.day ? ' has-dot' : ''}`} onClick={() => choose('day', d)}>
              {d}
            </button>
          ))}
        </div>
      )}
      {tab === 'month' && (
        <div class="grid grid--3">
          {MONTHS.map((m, i) => (
            <button type="button" key={m} class={`chip${i + 1 === month ? ' is-on' : ''}${dot && i + 1 === ANSWER.month ? ' has-dot' : ''}`} onClick={() => choose('month', i + 1)}>
              {m}
            </button>
          ))}
        </div>
      )}
      {tab === 'year' && (
        <div class="grid grid--4">
          {YEARS.map((y) => (
            <button type="button" key={y} class={`chip${y === year ? ' is-on' : ''}${dotYear && y === ANSWER.year ? ' has-dot' : ''}`} onClick={() => choose('year', y)}>
              {y}
            </button>
          ))}
        </div>
      )}
      <div class="sheet__actions">
        <button type="button" class="sheet__cancel" onClick={onClose}>
          {copy.form.cancel}
        </button>
        <Button3D disabled={!(day && month && year)} onClick={() => day && month && year && onConfirm(day, month, year)}>
          {copy.form.confirm}
        </Button3D>
      </div>
    </Sheet>
  );
}
