import React from 'react';

export default function Logo({
  width = 150,
  height = 40,
  className = '',
  primary = '#ffffff',
  subtitle = '#bfc6cb',
  markWidth = 60,
  markHeight = 50,
  viewBoxWidth = 310,
  viewBoxHeight = 50,
}) {
  // ensure viewBox tall enough for fonts
  const brickTop = 4;
  const vbHeight = Math.max(viewBoxHeight, Math.ceil(markHeight + brickTop * 2 + 4));
  const wordmarkX = markWidth + 12;
  const textMaxWidth = Math.max(40, viewBoxWidth - wordmarkX - 8);

  // main font sized relative to bricks but kept slightly smaller to avoid clipping
  const mainFontSize = Math.min(Math.floor(markHeight *1.1), 36);
  const subFontSize = Math.max(9, Math.round(mainFontSize * 0.45));

  // small vertical gap between lines (adaptive)
  const gap = Math.max(6, Math.round(subFontSize * 1.1));
  const mainY = -Math.round(gap / 3);
  const subY = Math.round(gap );

  // vertical center of bricks
  const brickCenterY = brickTop + markHeight / 2;

  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox={`0 0 ${viewBoxWidth} ${vbHeight}`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Podsiadly Construction"
    >
      <title>Podsiadly Construction</title>

      {/* bricks mark (uses your /images/bricks.png) */}
      <image
        href="/images/bricks.png"
        x="0"
        y={brickTop}
        width={markWidth}
        height={markHeight}
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      />

      {/* wordmark group centered vertically to brick center */}
      <g transform={`translate(${wordmarkX}, ${brickCenterY})`}>
        <text
          x="0"
          y={mainY}
          textLength={String(textMaxWidth)}
          fontSize={mainFontSize}
          fontWeight="700"
          fill={primary}
          textAnchor="start"
          dominantBaseline="middle"
        >
          PODSIADLY
        </text>

        <text
          x="0"
          y={subY}
          fontFamily="Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial"
          fontSize={subFontSize}
          fontWeight="600"
          fill={subtitle}
          textAnchor="start"
          textLength={String(textMaxWidth)}
          lengthAdjust="spacingAndGlyphs"
          dominantBaseline="middle"
        >
          CONSTRUCTION
        </text>
      </g>
    </svg>
  );
}