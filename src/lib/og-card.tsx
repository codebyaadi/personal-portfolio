import { ImageResponse } from 'next/og';
import { loadOgFonts } from '@/lib/og-fonts';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

interface OgCard {
  lines: string[];
  fontSize: number;
  left: string;
  right: string;
}

/** The share image every page uses: a headline on the feature wine. Hexes mirror globals.css. */
export async function ogCard({ lines, fontSize, left, right }: OgCard) {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 80,
        background: '#5b1730',
        color: '#ffffff',
        fontFamily: 'Sora',
      }}
    >
      <div
        style={{
          display: 'flex',
          fontSize: 44,
          fontWeight: 800,
          letterSpacing: -1.8,
        }}
      >
        aadi<span style={{ color: '#ffc29e' }}>.</span>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          fontSize,
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: fontSize * -0.04,
        }}
      >
        {lines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 28,
          color: '#e6c3cb',
        }}
      >
        <span>{left}</span>
        <span>{right}</span>
      </div>
    </div>,
    { ...ogSize, fonts: await loadOgFonts() }
  );
}
