const sizes = {
  sm: { box: "h-8 w-8 rounded-lg", icon: "h-4 w-4" },
  lg: { box: "h-12 w-12 rounded-xl", icon: "h-6 w-6" },
};

export function BrandIcon({
  size = "lg",
  className = "",
}: {
  size?: keyof typeof sizes;
  className?: string;
}) {
  const s = sizes[size];
  return (
    <div
      className={`flex items-center justify-center bg-gray-900 text-white ${s.box} ${className}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={s.icon}
      >
        <path d="M12 15v2" />
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 1 1 8 0v3" />
      </svg>
    </div>
  );
}