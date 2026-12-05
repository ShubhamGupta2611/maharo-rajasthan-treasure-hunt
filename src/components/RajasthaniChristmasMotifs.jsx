/**
 * Custom inline SVGs blending Maharo Rajasthan heritage motifs
 * (jharokha arch, lotus crown, jaali corner filigree) with subtle
 * Christmas elements (golden star, holly leaves, winter berries).
 */

export function JharokhaCrest() {
  return (
    <svg
      className="crest-svg"
      viewBox="0 0 280 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Subtle Rajasthani scalloped arch */}
      <path
        d="M16 68 C42 68 58 46 82 40 C102 35 120 26 140 16 C160 26 178 35 198 40 C222 46 238 68 264 68"
        stroke="url(#goldGrad)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M36 68 C58 68 72 52 94 47 C112 43 126 35 140 26 C154 35 168 43 186 47 C208 52 222 68 244 68"
        stroke="url(#goldGrad)"
        strokeWidth="0.9"
        strokeDasharray="3 3"
        opacity="0.75"
      />

      {/* Left holly & pine sprig */}
      <path
        d="M116 34 C106 28 96 29 90 36 C98 40 107 41 116 34 Z"
        fill="#134634"
        stroke="#C89B3C"
        strokeWidth="0.9"
      />
      <path
        d="M122 28 C113 18 102 18 96 23 C103 28 112 31 122 28 Z"
        fill="#1C5B44"
        stroke="#C89B3C"
        strokeWidth="0.9"
      />

      {/* Right holly & pine sprig */}
      <path
        d="M164 34 C174 28 184 29 190 36 C182 40 173 41 164 34 Z"
        fill="#134634"
        stroke="#C89B3C"
        strokeWidth="0.9"
      />
      <path
        d="M158 28 C167 18 178 18 184 23 C177 28 168 31 158 28 Z"
        fill="#1C5B44"
        stroke="#C89B3C"
        strokeWidth="0.9"
      />

      {/* Holly berries in royal maroon */}
      <circle cx="123" cy="34" r="2.6" fill="#7A1229" stroke="#E5C16C" strokeWidth="0.7" />
      <circle cx="157" cy="34" r="2.6" fill="#7A1229" stroke="#E5C16C" strokeWidth="0.7" />

      {/* Central Christmas Star / Rajasthani Surya */}
      <path
        d="M140 4 L143.5 13.5 L153 17 L143.5 20.5 L140 30 L136.5 20.5 L127 17 L136.5 13.5 Z"
        fill="url(#goldGrad)"
      />
      <circle cx="140" cy="17" r="2.2" fill="#5C0A1E" />

      {/* Small twinkling stars */}
      <path d="M62 28 L63.5 32 L67.5 33.5 L63.5 35 L62 39 L60.5 35 L56.5 33.5 L60.5 32 Z" fill="#E5C16C" opacity="0.85" />
      <path d="M218 28 L219.5 32 L223.5 33.5 L219.5 35 L218 39 L216.5 35 L212.5 33.5 L216.5 32 Z" fill="#E5C16C" opacity="0.85" />

      <defs>
        <linearGradient id="goldGrad" x1="16" y1="4" x2="264" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9E7625" />
          <stop offset="50%" stopColor="#E5C16C" />
          <stop offset="100%" stopColor="#9E7625" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CornerOrnament({ position }) {
  return (
    <svg
      className={`corner-ornament corner-ornament--${position}`}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3 41 V15 C3 8.37 8.37 3 15 3 H41"
        stroke="#C89B3C"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M9 35 V17 C9 12.58 12.58 9 17 9 H35"
        stroke="#134634"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M11 11 C15 11 17 13 17 17 C13 17 11 15 11 11 Z"
        fill="#C89B3C"
        opacity="0.85"
      />
      <circle cx="7" cy="7" r="1.8" fill="#7A1229" />
    </svg>
  );
}

export function FestiveDivider() {
  return (
    <div className="festive-divider" aria-hidden="true">
      <span className="festive-divider__line" />
      <svg
        className="festive-divider__icon"
        viewBox="0 0 48 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16 10 C12 6 7 6 4 10 C7 14 12 14 16 10 Z"
          fill="#134634"
          stroke="#C89B3C"
          strokeWidth="0.8"
        />
        <path
          d="M32 10 C36 6 41 6 44 10 C41 14 36 14 32 10 Z"
          fill="#134634"
          stroke="#C89B3C"
          strokeWidth="0.8"
        />
        <path
          d="M24 2 L27 10 L24 18 L21 10 Z"
          fill="#C89B3C"
        />
        <circle cx="17.5" cy="10" r="1.8" fill="#7A1229" />
        <circle cx="30.5" cy="10" r="1.8" fill="#7A1229" />
      </svg>
      <span className="festive-divider__line" />
    </div>
  );
}
