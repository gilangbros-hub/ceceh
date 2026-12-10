import { copy } from '../copy';
import type { FormValue } from '../logic';

interface Props {
  value: FormValue;
  /** Cencih doubts the date: strike it and scribble "Jojo?" next to it. */
  doubted: boolean;
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * "Kartu Tanda Ceceh": the card fills itself in as she picks. Callback to "Ini mah KTP-nya" in B3.
 * Photo background follows the real e-KTP rule: red for odd birth years, blue for even.
 */
export function KtpCard({ value, doubted }: Props) {
  const city = value.city ? value.city.toUpperCase() : '……';
  const date = value.day && value.month && value.year ? `${pad(value.day)}-${pad(value.month)}-${value.year}` : '..-..-....';
  const photo = value.year ? (value.year % 2 ? 'odd' : 'even') : 'none';
  const k = copy.ktp;
  return (
    <figure class="ktp" aria-label={k.header}>
      <p class="ktp__head">{k.header}</p>
      <div class="ktp__body">
        <dl class="ktp__rows">
          <div>
            <dt>{k.name}</dt>
            <dd>{k.nameValue}</dd>
          </div>
          <div>
            <dt>{k.nick}</dt>
            <dd>{k.nickValue}</dd>
          </div>
          <div>
            <dt>{k.birth}</dt>
            <dd>
              <span class="ktp__fill" key={city}>
                {city}
              </span>
              ,{' '}
              <span class={`ktp__fill${doubted ? ' is-struck' : ''}`} key={date}>
                {date}
              </span>
              {doubted && <span class="ktp__note">{k.jojoNote}</span>}
            </dd>
          </div>
          <div>
            <dt>{k.valid}</dt>
            <dd>{k.validValue}</dd>
          </div>
        </dl>
        <div class={`ktp__photo ktp__photo--${photo}`} aria-hidden="true" />
      </div>
    </figure>
  );
}
