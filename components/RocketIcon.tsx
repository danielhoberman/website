export default function RocketIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className="rocket-icon"
      aria-hidden="true"
    >
      {/* Hand-drawn style rocket - subtle sketch with slight imperfections */}
      <path
        d="M12 2.5 L8.5 8 L10.2 9.5 L12 8 L13.8 9.5 L15.5 8 L12 2.5 Z"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M8.5 8 L8.5 13.5 L10.2 15.2 L13.8 15.2 L15.5 13.5 L15.5 8"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M10.2 15.2 L10.2 19.5 L12 21.2 L13.8 19.5 L13.8 15.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      {/* Small fins - slightly offset for hand-drawn feel */}
      <path
        d="M8.5 10 L7 11.5 L8.5 11.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M15.5 10 L17 11.5 L15.5 11.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      {/* Window - slightly off-center for hand-drawn feel */}
      <circle
        cx="12"
        cy="10.8"
        r="1.2"
        fill="none"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

