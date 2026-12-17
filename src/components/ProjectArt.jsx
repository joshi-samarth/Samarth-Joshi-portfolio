function Photos() {
  return (
    <>
      <g transform="rotate(-15 180 135)">
        <rect x="97" y="54" width="144" height="165" rx="8" fill="#623624" />
        <path d="M108 192V66h122v126z" fill="#48281e" stroke="none"/>
      </g>
      <g transform="rotate(10 204 130)">
        <rect x="123" y="42" width="145" height="168" rx="8" fill="#ffac73" />
        <rect x="133" y="52" width="125" height="132" rx="4" fill="#43271d" stroke="none"/>
        <circle cx="196" cy="105" r="24" fill="#ffddba" stroke="none"/>
        <path d="M151 174q4-37 45-37t45 37" fill="#ff9550" stroke="none"/>
        <circle cx="196" cy="197" r="3" fill="#43271d" stroke="none"/>
      </g>
      <path d="M101 80V50h31m108 0h31v30m0 96v30h-31m-108 0h-31v-30" stroke="#fff1dc" strokeWidth="4"/>
    </>
  );
}

function Team() {
  return (
    <>
      <path d="M180 56 88 192H272Z" strokeDasharray="5 6" stroke="#ffe3c5"/>
      {[[180, 60], [88, 192], [272, 192]].map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle r="42" fill={i ? '#593622' : '#ffab73'} />
          <g fill={i ? '#ffab73' : '#42241b'} stroke="none">
            <circle cy="-10" r="13"/>
            <path d="M-24 23q3-16 24-16t24 16Z"/>
          </g>
        </g>
      ))}
      <path d="M166 145h28m-14-14v28" stroke="#ffefd7" strokeWidth="4" strokeLinecap="round"/>
    </>
  );
}

function Storage() {
  return (
    <>
      <path d="M88 99a98 98 0 0 1 180-8l-27-7m27 7 6-26M272 161a98 98 0 0 1-180 8l27 7m-27-7-6 26"
        stroke="#ffddbe" strokeWidth="3" strokeLinejoin="round"/>
      <path d="M123 91h114l-12 86q-45 23-90 0Z" fill="#a84e26"/>
      <ellipse cx="180" cy="91" rx="57" ry="16" fill="#573020"/>
      <path d="m160 141 14 15 28-31" stroke="#fff1dc" strokeWidth="5" strokeLinecap="round"/>
    </>
  );
}

const artwork = { findmyshot: Photos, hacknest: Team, 's3-lifecycle': Storage };

export default function ProjectArt({ id }) {
  const Drawing = artwork[id];
  return (
    <svg viewBox="0 0 360 260" fill="none" stroke="#ffab73" strokeWidth="2" aria-hidden="true">
      <Drawing />
    </svg>
  );
}
