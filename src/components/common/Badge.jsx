export default function Badge({
  children,
  variant = 'neutral',
  icon,
  className = '',
}) {
  return (
    <span className={`badge badge-${variant} ${className}`}>
      {icon && <span className="badge-icon">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
