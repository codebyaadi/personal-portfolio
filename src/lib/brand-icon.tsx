import { ImageResponse } from 'next/og';
import { loadOgFonts } from './og-fonts';

/** The site mark: the wordmark's "a" and its dot, on the wine panel colour. */
export async function renderBrandIcon(size: number) {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#5b1730',
        color: '#ffffff',
        fontFamily: 'Sora',
        fontWeight: 800,
        fontSize: size * 0.82,
        lineHeight: 1,
      }}
    >
      <div
        style={{
          display: 'flex',
          marginTop: size * -0.1,
          marginLeft: size * -0.16,
        }}
      >
        a
      </div>
      <div
        style={{
          position: 'absolute',
          right: size * 0.205,
          bottom: size * 0.27,
          width: size * 0.15,
          height: size * 0.15,
          borderRadius: size,
          background: '#ffc29e',
          display: 'flex',
        }}
      />
    </div>,
    { width: size, height: size, fonts: await loadOgFonts() }
  );
}
