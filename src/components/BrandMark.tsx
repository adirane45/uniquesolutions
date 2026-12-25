export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="6" fill="#1E3A8A" />
      <path
        d="M9.5 10V17.5C9.5 20.5376 11.9624 23 15 23H17C20.0376 23 22.5 20.5376 22.5 17.5V10"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
      <rect x="14" y="9" width="4" height="4" rx="1" fill="#60A5FA" />
    </svg>
  );
}
