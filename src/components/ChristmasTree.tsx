import classNames from 'classnames';

const LIGHTS = [
  // Top tier
  { cx: 18, cy: 14.5, r: 1.5, color: '#ef4444', delay: '0s', duration: '1.5s' },
  {
    cx: 15.2,
    cy: 17.5,
    r: 1.4,
    color: '#38bdf8',
    delay: '0.5s',
    duration: '1.8s',
  },
  {
    cx: 21,
    cy: 17.2,
    r: 1.4,
    color: '#facc15',
    delay: '1.0s',
    duration: '1.6s',
  },
  // Middle tier
  {
    cx: 13.5,
    cy: 23.2,
    r: 1.5,
    color: '#f472b6',
    delay: '0.3s',
    duration: '1.7s',
  },
  {
    cx: 18.2,
    cy: 22.8,
    r: 1.6,
    color: '#fef08a',
    delay: '0.9s',
    duration: '1.4s',
  },
  {
    cx: 22.6,
    cy: 24,
    r: 1.5,
    color: '#ef4444',
    delay: '1.3s',
    duration: '1.9s',
  },
  // Bottom tier
  {
    cx: 10.6,
    cy: 30.2,
    r: 1.6,
    color: '#facc15',
    delay: '0.2s',
    duration: '1.6s',
  },
  {
    cx: 15.6,
    cy: 29.4,
    r: 1.6,
    color: '#38bdf8',
    delay: '0.8s',
    duration: '1.5s',
  },
  {
    cx: 20.6,
    cy: 30.6,
    r: 1.6,
    color: '#f472b6',
    delay: '1.2s',
    duration: '1.8s',
  },
  {
    cx: 25.6,
    cy: 29.8,
    r: 1.6,
    color: '#34d399',
    delay: '0.6s',
    duration: '1.7s',
  },
];

export default function ChristmasTree({
  className,
}: {
  className?: string;
}): JSX.Element {
  return (
    <svg
      className={classNames('inline-block overflow-visible', className)}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 36 40"
      aria-hidden="true"
    >
      {/* Trunk */}
      <rect
        x="15"
        y="32"
        width="6"
        height="6"
        rx="1"
        className="fill-[#7c4a1d] dark:fill-[#9a5d26]"
      />

      {/* Bottom tier */}
      <path
        d="M18 17L5 33.2C4.5 33.9 5 34.8 5.8 34.8H30.2C31 34.8 31.5 33.9 31 33.2L18 17Z"
        className="fill-[#14532d] dark:fill-[#15803d]"
      />
      {/* Middle tier */}
      <path
        d="M18 11.2L8.2 25.3C7.7 26 8.2 26.9 9 26.9H27C27.8 26.9 28.3 26 27.8 25.3L18 11.2Z"
        className="fill-[#166534] dark:fill-[#16a34a]"
      />
      {/* Top tier */}
      <path
        d="M18 5.8L11.4 18.2C11 18.9 11.5 19.7 12.3 19.7H23.7C24.5 19.7 25 18.9 24.6 18.2L18 5.8Z"
        className="fill-[#15803d] dark:fill-[#22c55e]"
      />

      {/* Subtle light garland wire */}
      <path
        d="M13.2 17.3Q18 19.2 22.8 17.1"
        fill="none"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="0.6"
      />
      <path
        d="M10.8 23.6Q18 26.2 25.2 23.4"
        fill="none"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="0.6"
      />
      <path
        d="M7.9 30.2Q18 33.4 28.1 30"
        fill="none"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="0.6"
      />

      {/* Twinkling fairy lights */}
      {LIGHTS.map((light, i) => (
        <g
          key={i}
          className="christmas-light"
          style={{
            animationDelay: light.delay,
            animationDuration: light.duration,
          }}
        >
          <circle
            cx={light.cx}
            cy={light.cy}
            r={light.r * 1.9}
            fill={light.color}
            opacity={0.32}
          />
          <circle cx={light.cx} cy={light.cy} r={light.r} fill={light.color} />
          <circle
            cx={light.cx - light.r * 0.3}
            cy={light.cy - light.r * 0.3}
            r={light.r * 0.35}
            fill="#ffffff"
            opacity={0.75}
          />
        </g>
      ))}

      {/* Glowing star on top */}
      <path
        className="christmas-star"
        d="M18 1.2L19.35 4.05L22.5 4.42L20.16 6.58L20.78 9.68L18 8.13L15.22 9.68L15.84 6.58L13.5 4.42L16.65 4.05L18 1.2Z"
        fill="#facc15"
        stroke="#fef08a"
        strokeWidth="0.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
