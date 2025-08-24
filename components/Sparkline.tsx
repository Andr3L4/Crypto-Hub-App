import React from 'react';

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  strokeWidth?: number;
}

const Sparkline: React.FC<SparklineProps> = ({
  data = [],
  width = 120,
  height = 40,
  strokeWidth = 2,
}) => {
  if (data.length < 2) {
    return <div style={{ width, height }} className="flex items-center justify-center text-gray-600 text-xs">Aguardando dados...</div>;
  }

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min;

  const points = data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = range === 0 ? height / 2 : height - ((d - min) / range) * height;
      return `${x},${y}`;
    })
    .join(' L ');

  const path = `M ${points}`;

  const isTrendingUp = data[data.length - 1] >= data[0];
  const strokeColor = isTrendingUp ? '#22c55e' : '#ef4444'; // Tailwind green-500 or red-500

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d={path}
        fill="none"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default React.memo(Sparkline);
