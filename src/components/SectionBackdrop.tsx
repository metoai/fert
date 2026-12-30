import React from 'react';

export type SectionBackdropVariant =
  | 'works'
  | 'viral'
  | 'growth'
  | 'trust'
  | 'packages'
  | 'contact';

interface FacetPolygon {
  points: string;
  opacity: number;
}

interface FacetLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  opacity: number;
}

interface StarAccent {
  points: string;
  opacity: number;
  reverse?: boolean;
}

interface CornerPiece {
  anchor: 'tl' | 'tr' | 'bl' | 'br';
  polygons: FacetPolygon[];
  lines: FacetLine[];
  star: StarAccent;
}

/** Coordinates for each 8-vertex 4-point brand star centered at (cx, cy). */
function buildBrandStar(cx: number, cy: number, outer: number, inner: number): string {
  return [
    `${cx},${cy - outer}`,
    `${cx + inner},${cy - inner}`,
    `${cx + outer},${cy}`,
    `${cx + inner},${cy + inner}`,
    `${cx},${cy + outer}`,
    `${cx - inner},${cy + inner}`,
    `${cx - outer},${cy}`,
    `${cx - inner},${cy - inner}`,
  ].join(' ');
}

const SECTION_BACKDROPS: Record<SectionBackdropVariant, CornerPiece[]> = {
  works: [
    {
      anchor: 'tl',
      polygons: [
        { points: '0,0 380,0 245,160 115,215 0,245', opacity: 0.5 },
        { points: '0,0 220,0 135,125 0,100', opacity: 0.36 },
      ],
      lines: [
        { x1: 0, y1: 245, x2: 115, y2: 215, opacity: 0.28 },
        { x1: 115, y1: 215, x2: 245, y2: 160, opacity: 0.28 },
        { x1: 245, y1: 160, x2: 380, y2: 0, opacity: 0.24 },
        { x1: 135, y1: 125, x2: 280, y2: 140, opacity: 0.16 },
      ],
      star: { points: buildBrandStar(318, 72, 24, 6), opacity: 0.26 },
    },
    {
      anchor: 'br',
      polygons: [
        { points: '420,360 95,360 225,220 420,130', opacity: 0.5 },
        { points: '420,360 220,360 295,275 420,225', opacity: 0.34 },
      ],
      lines: [
        { x1: 95, y1: 360, x2: 225, y2: 220, opacity: 0.26 },
        { x1: 225, y1: 220, x2: 420, y2: 130, opacity: 0.22 },
      ],
      star: { points: buildBrandStar(338, 286, 18, 5), opacity: 0.22, reverse: true },
    },
  ],
  viral: [
    {
      anchor: 'tr',
      polygons: [
        { points: '95,0 420,0 420,320 230,200', opacity: 0.52 },
        { points: '215,0 420,0 420,195 305,120', opacity: 0.34 },
      ],
      lines: [
        { x1: 95, y1: 0, x2: 230, y2: 200, opacity: 0.28 },
        { x1: 230, y1: 200, x2: 420, y2: 320, opacity: 0.22 },
        { x1: 155, y1: 65, x2: 345, y2: 145, opacity: 0.18 },
      ],
      star: { points: buildBrandStar(328, 76, 26, 7), opacity: 0.26 },
    },
    {
      anchor: 'bl',
      polygons: [{ points: '0,115 190,230 295,360 0,360', opacity: 0.44 }],
      lines: [
        { x1: 0, y1: 115, x2: 190, y2: 230, opacity: 0.25 },
        { x1: 190, y1: 230, x2: 295, y2: 360, opacity: 0.21 },
      ],
      star: { points: buildBrandStar(84, 272, 20, 5), opacity: 0.22, reverse: true },
    },
  ],
  growth: [
    {
      anchor: 'bl',
      polygons: [
        { points: '0,150 155,215 265,165 400,360 0,360', opacity: 0.5 },
        { points: '0,250 190,285 270,360 0,360', opacity: 0.34 },
      ],
      lines: [
        { x1: 0, y1: 150, x2: 155, y2: 215, opacity: 0.26 },
        { x1: 155, y1: 215, x2: 265, y2: 165, opacity: 0.26 },
        { x1: 265, y1: 165, x2: 400, y2: 360, opacity: 0.22 },
      ],
      star: { points: buildBrandStar(252, 134, 20, 5), opacity: 0.24 },
    },
    {
      anchor: 'tr',
      polygons: [{ points: '145,0 420,0 420,250 285,155', opacity: 0.46 }],
      lines: [
        { x1: 145, y1: 0, x2: 285, y2: 155, opacity: 0.25 },
        { x1: 285, y1: 155, x2: 420, y2: 250, opacity: 0.22 },
        { x1: 230, y1: 0, x2: 365, y2: 115, opacity: 0.16 },
      ],
      star: { points: buildBrandStar(342, 68, 18, 5), opacity: 0.22, reverse: true },
    },
  ],
  trust: [
    {
      anchor: 'tl',
      polygons: [{ points: '0,0 320,0 190,145 0,210', opacity: 0.44 }],
      lines: [
        { x1: 0, y1: 210, x2: 190, y2: 145, opacity: 0.24 },
        { x1: 190, y1: 145, x2: 320, y2: 0, opacity: 0.22 },
        { x1: 0, y1: 92, x2: 155, y2: 92, opacity: 0.16 },
      ],
      star: { points: buildBrandStar(92, 66, 18, 5), opacity: 0.2, reverse: true },
    },
    {
      anchor: 'br',
      polygons: [{ points: '420,360 120,360 250,225 420,165', opacity: 0.48 }],
      lines: [
        { x1: 120, y1: 360, x2: 250, y2: 225, opacity: 0.24 },
        { x1: 250, y1: 225, x2: 420, y2: 165, opacity: 0.2 },
      ],
      star: { points: buildBrandStar(328, 282, 20, 5), opacity: 0.22 },
    },
  ],
  packages: [
    {
      anchor: 'tr',
      polygons: [
        { points: '75,0 420,0 420,330 265,245 170,130', opacity: 0.54 },
        { points: '215,0 420,0 420,195 300,135', opacity: 0.36 },
      ],
      lines: [
        { x1: 75, y1: 0, x2: 170, y2: 130, opacity: 0.28 },
        { x1: 170, y1: 130, x2: 265, y2: 245, opacity: 0.26 },
        { x1: 265, y1: 245, x2: 420, y2: 330, opacity: 0.22 },
        { x1: 215, y1: 0, x2: 300, y2: 135, opacity: 0.2 },
      ],
      star: { points: buildBrandStar(336, 74, 26, 7), opacity: 0.28 },
    },
    {
      anchor: 'bl',
      polygons: [{ points: '0,90 155,175 275,360 0,360', opacity: 0.48 }],
      lines: [
        { x1: 0, y1: 90, x2: 155, y2: 175, opacity: 0.26 },
        { x1: 155, y1: 175, x2: 275, y2: 360, opacity: 0.22 },
        { x1: 0, y1: 220, x2: 155, y2: 175, opacity: 0.16 },
      ],
      star: { points: buildBrandStar(78, 278, 22, 6), opacity: 0.24, reverse: true },
    },
  ],
  contact: [
    {
      anchor: 'tl',
      polygons: [{ points: '0,0 300,0 185,150 0,220', opacity: 0.44 }],
      lines: [
        { x1: 0, y1: 220, x2: 185, y2: 150, opacity: 0.24 },
        { x1: 185, y1: 150, x2: 300, y2: 0, opacity: 0.2 },
      ],
      star: { points: buildBrandStar(84, 70, 20, 5), opacity: 0.2 },
    },
    {
      anchor: 'br',
      polygons: [{ points: '420,360 65,360 220,220 420,135', opacity: 0.54 }],
      lines: [
        { x1: 65, y1: 360, x2: 220, y2: 220, opacity: 0.28 },
        { x1: 220, y1: 220, x2: 420, y2: 135, opacity: 0.24 },
      ],
      star: { points: buildBrandStar(332, 272, 24, 6), opacity: 0.25, reverse: true },
    },
  ],
};

interface SectionBackdropProps {
  variant: SectionBackdropVariant;
}

/**
 * Architectural Deep Pine facet planes, Muted Sage hairlines, and 4-point brand stars
 * layered softly behind each #193C2D section.
 */
export const SectionBackdrop: React.FC<SectionBackdropProps> = ({ variant }) => {
  const pieces = SECTION_BACKDROPS[variant];

  return (
    <div className="section-backdrop" aria-hidden="true">
      {pieces.map((piece) => (
        <svg
          key={piece.anchor}
          className={`section-bg-piece section-bg-piece--${piece.anchor}`}
          viewBox="0 0 420 360"
          fill="none"
          shapeRendering="geometricPrecision"
        >
          {piece.polygons.map((poly, idx) => (
            <polygon
              key={idx}
              points={poly.points}
              fill="#0E2219"
              opacity={poly.opacity}
            />
          ))}
          {piece.lines.map((line, idx) => (
            <line
              key={idx}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="#6E9B84"
              strokeOpacity={line.opacity}
              strokeWidth="1"
            />
          ))}
          <polygon
            className={`bg-star ${piece.star.reverse ? 'bg-star-2' : ''}`}
            points={piece.star.points}
            fill="#6E9B84"
            opacity={piece.star.opacity}
          />
        </svg>
      ))}
    </div>
  );
};
