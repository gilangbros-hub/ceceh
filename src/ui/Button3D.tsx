import type { ButtonHTMLAttributes, ComponentChildren } from 'preact';

type Variant = 'primary' | 'secondary' | 'ink';

interface Props extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'size'> {
  variant?: Variant;
  block?: boolean;
  children: ComponentChildren;
}

/** Chunky pressable button: the face sits on a darker edge and sinks into it when pressed. */
export function Button3D({ variant = 'primary', block, children, class: cls, ...rest }: Props) {
  return (
    <button type="button" class={`btn3d btn3d--${variant}${block ? ' btn3d--block' : ''}${cls ? ` ${cls}` : ''}`} {...rest}>
      <span class="btn3d__face">{children}</span>
    </button>
  );
}
