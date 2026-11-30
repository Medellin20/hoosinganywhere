import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default async function Icon() {
  const logo = await readFile(join(process.cwd(), 'public', 'immospain-logo.png'));

  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: 64, height: 64, borderRadius: 12, overflow: 'hidden' }}>
        {/* The window isolates the Spanish pin from the supplied artwork. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          src={`data:image/png;base64,${logo.toString('base64')}`}
          style={{ position: 'absolute', width: 384, height: 256, left: -52, top: -58 }}
        />
      </div>
    ),
    size,
  );
}
