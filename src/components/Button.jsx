import { ArrowRight } from 'lucide-react';

export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  showArrow = true,
  className = '',
  type = 'button',
  ...props
}) {
  const variantClass =
    variant === 'secondary'
      ? 'btn-sacred-secondary'
      : variant === 'pale-gold'
      ? 'btn-pale-gold'
      : variant === 'dark-outline'
      ? 'btn-dark-outline'
      : 'btn-sacred-primary';

  const content = (
    <>
      <span>{children}</span>
      {showArrow && <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${variantClass} ${className}`} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${variantClass} ${className}`}
      {...props}
    >
      {content}
    </button>
  );
}
