export function Wordmark() {
  return (
    <svg className="wordmark" viewBox="0 0 149 48" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M1 1h19.7C36 1 45 9.7 45 24S36 47 20.7 47H1zm13 11v24h6.3C28 36 31.5 32 31.5 24s-3.8-12-11.2-12z" />
      <path d="M47 47V1h12.8L77 25.5V1h12.5v46H77L59.5 22v25zm46-46h13v26.2c0 6.2 2.6 9.6 8.3 9.6s8.3-3.4 8.3-9.6V1h13v26.6c0 13.6-8.2 20.4-21.3 20.4S93 41.2 93 27.6z" />
      <circle cx="142" cy="40.7" r="6.8" fill="var(--accent)" />
    </svg>
  )
}

export function Arrow({ direction = 'diagonal' }) {
  return (
    <svg className={`arrow arrow--${direction}`} width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
      <path d="M2 12h19m-8.5-8.5L21 12l-8.5 8.5" />
    </svg>
  )
}

export function Star() {
  return (
    <svg className="star" viewBox="0 0 48 48" aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d="M24 1v46" stroke="currentColor" strokeWidth="5.6"
          transform={`rotate(${i * 30} 24 24)`} />
      ))}
    </svg>
  )
}
