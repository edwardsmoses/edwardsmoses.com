import React from "react";

const LagosSkyline = () => (
  <svg
    aria-hidden="true"
    className="home-skyline"
    viewBox="0 0 336 104"
    preserveAspectRatio="xMidYMid slice"
    fill="none"
    stroke="currentColor"
    strokeLinejoin="round"
    strokeLinecap="round"
  >
    <g className="home-sky">
      <circle
        className="home-sun"
        cx="213"
        cy="48"
        r="29"
        stroke="none"
        fill="#f4cf75"
      />
      <g className="home-moon" stroke="none" fill="#f4cf75">
        <path d="M225 10a20 20 0 1 0 22 25 23 23 0 0 1-22-25Z" />
        <path d="m247 11 1.5 5 5 1.5-5 1.5-1.5 5-1.5-5-5-1.5 5-1.5zM194 9l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" />
      </g>
      <path
        className="home-birds"
        d="M84 24q6 0 8 5 2-7 10-8m-33 14q4-1 7 3 2-5 7-5m30-21q3 0 5 3 1-4 6-5"
        strokeWidth="1.6"
      />
    </g>
    {/* Waterfront */}
    <g strokeWidth="1.4">
      <path d="M11 77h16v-6h5v-5h8v10h4V56l8-3v23h5V45l13 3v28h4V63h7v13h5V55h10v21h4v-6h7v6" />
      <path
        d="M60 45v-4h5v5m-2-5v-6m26 20v-4h5v4M47 59v13m3-15v15m10-23v24m7-23v23m21-14v14m5-14v14"
        strokeWidth=".9"
      />
      <path
        d="M62 51h2m-2 4h2m-2 4h2m-2 4h2m-2 4h2m-2 4h2m-29-1h2m40-4v5"
        strokeWidth="1.8"
      />
      <path d="M230 76h7V64h9v11h5V48l10-3v30h5V38l13-5v42h4V54h5v-3h5v24h4V64h7v10h4v-5h5v7h14" />
      <path
        d="M254 50v22m4-23v23m11-32v32m7-35v35m10-15v15m4-17v17m-18-36v-5h3v3m-2-3v-6"
        strokeWidth=".9"
      />
      <path
        d="M272 42h1m-1 4h1m-1 4h1m-1 4h1m-1 4h1m-1 4h1m-1 4h1m-1 4h1m-32-3v5m59-5v5"
        strokeWidth="1.7"
      />
    </g>
    {/* Lekki–Ikoyi Link Bridge */}
    <path d="M96 68q78-14 143-2m-142 5q77-13 142-2" strokeWidth="1.9" />
    <path
      d="M155 75l8-69h2l7 69h-4l-4-47-5 47zm-40-7v8m3-8v8m93-10v10m3-10v10"
      strokeWidth="1.5"
    />
    <path d="m162 13-60 54m60-49-52 47m51-41-43 40m42-34-34 33m34-27-26 26m25-19-17 19m16-12-9 11m17-48 65 52m-65-47 56 46m-55-40 46 39m-46-33 37 32m-36-26 27 25m-26-19 18 19m-17-12 9 12" />
    <path
      d="M21 78q148-2 293-1M65 74h36m125 0h65m-147 1h43"
      strokeWidth="1.6"
    />
    {/* Small boat and reflections */}
    <path d="M182 80q12 2 29-1l-5 5h-19z" fill="currentColor" />
    <path d="M194 81v-6l5-2 4 7m-13-3 13 12" strokeWidth="1.7" />
    <circle cx="197" cy="70" r="1.7" fill="currentColor" />
    <path
      d="M7 82h30m7 0h27m-46 4h28m5 2h26m-11-6h32m-8 4h24m-39 6h15m12 3h19m-7-13h31m-20 5h27m-9 6h18m-11-11h15m-11 5h11m-10 3h22m-11 6h10m5-10h16m-6 6h22m1-10h26m-14 5h31m-39 7h15m9-3h20m-12-8h41m-19 5h13m6-6h40m-25 5h12m-175 13h16"
      strokeWidth="1.2"
    />
  </svg>
);

export default LagosSkyline;
