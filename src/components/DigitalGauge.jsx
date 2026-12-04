import React from 'react';

/**
 * Precision Digital Instrument Gauge
 * Rendered using SVG with illuminated ticks, neon lime gradient arc, and central telemetry readouts.
 * Directly modeled from the luxury automotive dashboard reference.
 */
export default function DigitalGauge({
  value = 100,
  maxValue = 260,
  minAngle = -140,
  maxAngle = 140,
  label = "Speed",
  unit = "km/h",
  size = 180,
  type = "speed", // 'speed' | 'battery' | 'fuel' | 'rpm'
  glowColor = "#C7F36B",
  showTicks = true,
  sublabel = ""
}) {
  const radius = size * 0.38;
  const strokeWidth = size * 0.055;
  const center = size / 2;

  // Calculate percentage (0 to 1)
  const clampedValue = Math.min(Math.max(value, 0), maxValue);
  const ratio = clampedValue / maxValue;
  
  // Angle sweep
  const totalAngle = maxAngle - minAngle;
  const currentAngle = minAngle + ratio * totalAngle;

  // SVG Arc calculation helpers
  const polarToCartesian = (centerX, centerY, r, angleInDegrees) => {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
    return {
      x: centerX + r * Math.cos(angleInRadians),
      y: centerY + r * Math.sin(angleInRadians)
    };
  };

  const describeArc = (x, y, r, startAngle, endAngle) => {
    const start = polarToCartesian(x, y, r, endAngle);
    const end = polarToCartesian(x, y, r, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    return [
      "M", start.x, start.y,
      "A", r, r, 0, largeArcFlag, 0, end.x, end.y
    ].join(" ");
  };

  const backgroundArcPath = describeArc(center, center, radius, minAngle, maxAngle);
  const activeArcPath = ratio > 0.01 
    ? describeArc(center, center, radius, minAngle, currentAngle) 
    : "";

  // Generate tick marks around the gauge
  const ticks = [];
  const tickCount = 18;
  for (let i = 0; i <= tickCount; i++) {
    const tickAngle = minAngle + (i / tickCount) * totalAngle;
    const isMajor = i % 3 === 0;
    const tickRadiusOuter = radius + strokeWidth * 0.9;
    const tickRadiusInner = tickRadiusOuter - (isMajor ? size * 0.05 : size * 0.025);
    const ptOuter = polarToCartesian(center, center, tickRadiusOuter, tickAngle);
    const ptInner = polarToCartesian(center, center, tickRadiusInner, tickAngle);
    const isPassed = tickAngle <= currentAngle;

    ticks.push(
      <line
        key={i}
        x1={ptInner.x}
        y1={ptInner.y}
        x2={ptOuter.x}
        y2={ptOuter.y}
        stroke={isPassed ? glowColor : '#393B42'}
        strokeWidth={isMajor ? 2 : 1}
        strokeOpacity={isPassed ? 0.95 : 0.4}
        strokeLinecap="round"
      />
    );
  }

  // Pointer indicator needle
  const needleLength = radius * 0.85;
  const needleTip = polarToCartesian(center, center, needleLength, currentAngle);

  return (
    <div className="relative flex flex-col items-center justify-center select-none" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="overflow-visible">
        <defs>
          <linearGradient id={`gauge-grad-${type}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C7F36B" />
            <stop offset="70%" stopColor="#84cc16" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>

          <filter id={`gauge-glow-${type}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="glow" />
            <feComposite in="SourceGraphic" in2="glow" operator="over" />
          </filter>
        </defs>

        {/* Ambient background ring */}
        <circle
          cx={center}
          cy={center}
          r={radius + strokeWidth * 1.5}
          fill="#17191D"
          stroke="#292B32"
          strokeWidth="1"
          opacity="0.8"
        />

        {/* Ticks */}
        {showTicks && <g>{ticks}</g>}

        {/* Base background track */}
        <path
          d={backgroundArcPath}
          fill="none"
          stroke="#292B32"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        {/* Active illuminated value arc */}
        {activeArcPath && (
          <path
            d={activeArcPath}
            fill="none"
            stroke={`url(#gauge-grad-${type})`}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            filter={`url(#gauge-glow-${type})`}
            className="transition-all duration-300 ease-out"
          />
        )}

        {/* Inner subtle glow ring */}
        <circle
          cx={center}
          cy={center}
          r={radius * 0.72}
          fill="#202126"
          stroke="#393B42"
          strokeWidth="1"
          opacity="0.6"
        />

        {/* Center needle / dot */}
        {type === 'speed' ? (
          <g>
            <line
              x1={center}
              y1={center}
              x2={needleTip.x}
              y2={needleTip.y}
              stroke="#C7F36B"
              strokeWidth="2.5"
              strokeLinecap="round"
              filter={`url(#gauge-glow-${type})`}
              className="transition-all duration-200 ease-out"
            />
            <circle cx={center} cy={center} r="6" fill="#C7F36B" />
            <circle cx={center} cy={center} r="2.5" fill="#17191D" />
          </g>
        ) : (
          <circle 
            cx={center} 
            cy={center} 
            r="4" 
            fill={glowColor}
            className="animate-pulse"
          />
        )}
      </svg>

      {/* Central Telemetric Readout */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-1">
        <span className="font-mono text-2xl lg:text-3xl font-extrabold text-[#F5F5F5] tracking-tight transition-all">
          {clampedValue}
        </span>
        <span className="text-[10px] font-mono uppercase font-bold text-[#A5A6AC] tracking-wider -mt-0.5">
          {unit}
        </span>
        {sublabel && (
          <span className="text-[9px] font-medium text-[#C7F36B] tracking-wider uppercase mt-0.5">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}
