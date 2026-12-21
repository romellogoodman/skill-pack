import type { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'quiet' };

export function Button({ variant = 'primary', type = 'button', className = '', ...rest }: Props) {
  return <button type={type} className={`fn-button fn-button--${variant} ${className}`.trim()} {...rest} />;
}
