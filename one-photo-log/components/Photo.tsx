import { useState } from 'react'
import type { One } from 'one'
import { usePhotoUri } from '../lib/usePhotoUri'

type PhotoProps = { name: string; alt: string; fit?: 'cover' | 'contain'; style?: One.CSSProperties }

export function Photo({ name, alt, fit = 'cover', style }: PhotoProps) {
  const { uri, isMissing } = usePhotoUri(name)
  const [hasFailed, setHasFailed] = useState(false)

  return (
    <div style={{ overflow: 'hidden', background: 'var(--surface)', ...style }}>
      {hasFailed || isMissing ? (
        <p style={{ margin: 0, padding: 12, color: 'var(--muted)', fontSize: 14 }}>写真が見つかりません</p>
      ) : uri ? (
        <img
          src={uri}
          alt={alt}
          onError={() => setHasFailed(true)}
          style={{ display: 'block', width: '100%', height: '100%', objectFit: fit }}
        />
      ) : null}
    </div>
  )
}
