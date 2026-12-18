export function BrandMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="14"
        fill="#0C0D0C"
        stroke="#2E2F2D"
        strokeWidth="2"
      />
      <path
        d="M29 16H35C45.8 16 52 22.8 52 32C52 41.2 45.8 48 35 48H29V46H34.6C42.6 46 46.4 40.4 46.4 32C46.4 23.6 42.6 18 34.6 18H29V16Z"
        fill="#F3EFE6"
      />
      <rect x="29" y="16" width="2.4" height="32" fill="#F3EFE6" />
      <rect x="26" y="16" width="6.5" height="1.7" fill="#F3EFE6" />
      <rect x="26" y="46.3" width="6.5" height="1.7" fill="#F3EFE6" />
      <path
        d="M24.8 15.5H29.4L40.4 48H34.4L24.8 15.5Z"
        fill="#0C0D0C"
        stroke="#0C0D0C"
        strokeWidth="3.2"
      />
      <path d="M12.5 48L24.8 15.5H26.8L15.4 48H12.5Z" fill="#F3EFE6" />
      <path d="M24.8 15.5H29.2L40.2 48H34.4L24.8 15.5Z" fill="#F3EFE6" />
      <rect x="17.2" y="36.8" width="14.5" height="1.8" fill="#F3EFE6" />
      <rect x="10.2" y="46.3" width="7.8" height="1.7" fill="#F3EFE6" />
      <rect x="32.2" y="46.3" width="10.2" height="1.7" fill="#F3EFE6" />
    </svg>
  );
}
