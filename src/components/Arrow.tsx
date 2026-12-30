export function Arrow({ angle = -45, size = 19 }: { angle?: number; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" style={{transform: `rotate(${angle}deg)`}}>
    <path d="M3 12h17m-7.5-7.5L20 12l-7.5 7.5" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
  </svg>;
}
