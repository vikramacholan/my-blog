import { ImageResponse } from 'next/og';
import { profile } from '@/data/profile';

export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '72px 84px',
        borderTop: '12px solid #a9a6ff',
        background: '#1e1e2e',
        color: '#f5f5ff',
      }}>
        <div style={{ color: '#bcbbff', fontSize: 30 }}>VIKLAB.ONLINE</div>
        <div style={{ marginTop: 28, fontWeight: 700, fontSize: 62 }}>{profile.name}</div>
        <div style={{ marginTop: 14, fontSize: 42 }}>{profile.title}</div>
        <div style={{ marginTop: 12, color: '#bcbbff', fontSize: 30 }}>{profile.focus}</div>
        <div style={{ marginTop: 36, fontSize: 25 }}>{profile.availability}</div>
      </div>
    ),
    size,
  );
}
