import React from 'react';

const NetworkVisualization = () => {
  const nodes = [
    { id: 1, x: 20, y: 30, delay: 0 },
    { id: 2, x: 45, y: 15, delay: 0.5 },
    { id: 3, x: 70, y: 25, delay: 1 },
    { id: 4, x: 30, y: 60, delay: 1.5 },
    { id: 5, x: 55, y: 70, delay: 2 },
    { id: 6, x: 80, y: 55, delay: 2.5 },
    { id: 7, x: 15, y: 85, delay: 3 },
    { id: 8, x: 65, y: 45, delay: 3.5 },
  ];

  const connections = [
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 1, to: 4 },
    { from: 4, to: 5 },
    { from: 5, to: 6 },
    { from: 3, to: 6 },
    { from: 4, to: 7 },
    { from: 5, to: 8 },
    { from: 8, to: 6 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden opacity-30 pointer-events-none">
      <svg
        className="w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(162, 100%, 50%)" stopOpacity="0.3" />
            <stop offset="50%" stopColor="hsl(216, 100%, 50%)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="hsl(169, 100%, 50%)" stopOpacity="0.3" />
          </linearGradient>
          
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Connections */}
        {connections.map((conn, index) => {
          const fromNode = nodes.find(n => n.id === conn.from);
          const toNode = nodes.find(n => n.id === conn.to);
          
          return (
            <line
              key={index}
              x1={fromNode.x}
              y1={fromNode.y}
              x2={toNode.x}
              y2={toNode.y}
              stroke="url(#lineGradient)"
              strokeWidth="0.3"
              strokeDasharray="4 2"
              filter="url(#glow)"
              style={{
                animation: `circuit-flow ${3 + index * 0.2}s linear infinite`,
                strokeDashoffset: 1000,
              }}
            />
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => (
          <g key={node.id}>
            <circle
              cx={node.x}
              cy={node.y}
              r="1.5"
              fill="hsl(216, 100%, 50%)"
              filter="url(#glow)"
              style={{
                animation: `float-nodes ${4 + node.delay}s ease-in-out infinite`,
                animationDelay: `${node.delay}s`,
              }}
            />
            <circle
              cx={node.x}
              cy={node.y}
              r="2.5"
              fill="none"
              stroke="hsl(162, 100%, 50%)"
              strokeWidth="0.2"
              opacity="0.5"
              style={{
                animation: `pulse-glow ${3 + node.delay}s ease-in-out infinite`,
                animationDelay: `${node.delay}s`,
              }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
};

export default NetworkVisualization;