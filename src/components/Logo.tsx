interface LogoProps {
  className?: string;
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <img
      src="/images/logo-limaespacio.jpg"
      alt="Lima Espacio"
      className={`object-contain ${className}`}
    />
  );
}
