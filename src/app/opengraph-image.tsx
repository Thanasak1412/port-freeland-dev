import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'Developer Portfolio'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
        }}
      >
        <div 
          style={{ 
            display: 'flex', 
            fontSize: 200,
            color: 'black',
            fontWeight: 800,
            letterSpacing: '-10px',
            marginBottom: 20
          }}
        >
          TS
        </div>
        <div style={{ fontSize: 40, color: '#666' }}>
          Senior Full-Stack Engineer
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
