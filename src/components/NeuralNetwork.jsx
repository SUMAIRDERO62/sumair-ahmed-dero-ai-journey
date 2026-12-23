const nodes = [
  [42, 114, 3],
  [110, 75, 4],
  [145, 174, 3],
  [205, 103, 5],
  [236, 218, 3],
  [282, 64, 3],
  [310, 154, 5],
  [348, 268, 4],
  [382, 98, 3],
  [425, 190, 5],
  [470, 62, 3],
  [512, 132, 4],
  [553, 228, 3],
  [588, 94, 4],
  [167, 304, 4],
  [252, 386, 3],
  [335, 342, 4],
  [448, 370, 3],
  [530, 318, 4],
];

const links = [
  [0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [2, 4],
  [3, 4], [3, 5], [3, 6], [4, 6], [4, 14], [5, 6],
  [5, 8], [6, 7], [6, 8], [6, 9], [7, 9], [7, 16],
  [8, 9], [8, 10], [9, 10], [9, 11], [9, 12], [9, 16],
  [10, 11], [10, 13], [11, 12], [11, 13], [12, 17], [12, 18],
  [14, 15], [14, 16], [15, 16], [15, 17], [16, 17], [16, 18],
  [17, 18],
];

const particles = [
  [76, 220], [127, 257], [193, 48], [277, 297], [335, 42],
  [400, 304], [490, 250], [565, 168], [605, 280], [215, 334],
];

export default function NeuralNetwork() {
  return (
    <div className="neural-visual" aria-hidden="true">
      <svg viewBox="0 0 640 440" preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="neural-halo">
            <stop offset="0%" stopColor="var(--app-accent)" stopOpacity=".16" />
            <stop offset="65%" stopColor="var(--app-accent2)" stopOpacity=".045" />
            <stop offset="100%" stopColor="var(--app-bg)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="neural-link" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--app-accent)" stopOpacity=".16" />
            <stop offset="52%" stopColor="var(--app-accent)" stopOpacity=".78" />
            <stop offset="100%" stopColor="var(--app-accent2)" stopOpacity=".2" />
          </linearGradient>
          <filter id="neural-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <ellipse cx="390" cy="218" rx="270" ry="210" fill="url(#neural-halo)" />
        <g className="neural-links">
          {links.map(([from, to], index) => (
            <line
              key={`${from}-${to}`}
              x1={nodes[from][0]}
              y1={nodes[from][1]}
              x2={nodes[to][0]}
              y2={nodes[to][1]}
              stroke="url(#neural-link)"
              className="neural-link"
              style={{ animationDelay: `${(index % 9) * 180}ms` }}
            />
          ))}
        </g>
        <g filter="url(#neural-glow)">
          {nodes.map(([x, y, radius], index) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r={radius}
              fill="var(--app-accent)"
              className="neural-node"
              style={{ animationDelay: `${(index % 7) * 240}ms` }}
            />
          ))}
        </g>
        <g>
          {particles.map(([x, y], index) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r={index % 3 === 0 ? 2 : 1.4}
              fill={index % 2 === 0 ? 'var(--app-accent)' : 'var(--app-accent2)'}
              className="neural-particle"
              style={{ animationDelay: `${index * 360}ms` }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
