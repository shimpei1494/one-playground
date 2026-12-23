import type { One } from 'one'

const button: One.CSSProperties = {
  minHeight: 44,
  paddingInline: 18,
  borderRadius: 12,
  border: '0 solid transparent',
  fontSize: 16,
  fontWeight: 600,
  fontFamily: 'system-ui',
}

export const primaryButton: One.CSSProperties = {
  ...button,
  color: 'var(--on-accent)',
  background: 'var(--accent)',
}

export const secondaryButton: One.CSSProperties = {
  ...button,
  color: 'var(--text)',
  background: 'var(--surface)',
}

export const dangerButton: One.CSSProperties = {
  ...button,
  color: 'var(--danger)',
  background: 'var(--surface)',
}

export const column: One.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  padding: 16,
  maxWidth: 720,
  width: '100%',
  boxSizing: 'border-box',
  marginInline: 'auto',
  color: 'var(--text)',
  fontFamily: 'system-ui',
}

export const noteField: One.CSSProperties = {
  width: '100%',
  minHeight: 96,
  boxSizing: 'border-box',
  padding: 12,
  borderRadius: 12,
  border: '1px solid var(--border)',
  background: 'var(--bg)',
  color: 'var(--text)',
  fontSize: 16,
  fontFamily: 'system-ui',
}
