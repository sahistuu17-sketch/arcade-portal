// Looping mini-demo of the new construction game: find the midpoint of AB with compass and ruler.
export default function BuildPreview() {
  return (
    <div className="pv pv-build" aria-hidden="true">
      <svg viewBox="0 0 300 190">
        <g className="b-fade">
          <line x1="70" y1="95" x2="230" y2="95" className="b-seg" />
          <circle cx="70" cy="95" r="5" className="b-pt" />
          <circle cx="230" cy="95" r="5" className="b-pt" />
          <text x="60" y="122" className="b-t">A</text>
          <text x="226" y="122" className="b-t">B</text>
        </g>
        <circle cx="70" cy="95" r="110" className="b-arc b-a1" pathLength="1" />
        <circle cx="230" cy="95" r="110" className="b-arc b-a2" pathLength="1" />
        <line x1="150" y1="0" x2="150" y2="190" className="b-line" pathLength="1" />
        <circle cx="150" cy="95" r="7" className="b-mid" />
        <text x="162" y="86" className="b-t b-mid-t">M</text>
        <g className="b-tools">
          <path d="M270 150 l-20 -28 M270 150 l-6 -30" className="b-compass" />
        </g>
      </svg>
      <span className="b-label">AM = MB ?</span>
    </div>
  )
}
