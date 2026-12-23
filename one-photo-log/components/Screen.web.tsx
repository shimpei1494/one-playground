import type { ReactNode } from 'react'

/** Web版。詳細画面は一覧に重なって表示されるので、背景とスクロールを自分で持つ。 */
export function Screen({ children }: { children: ReactNode }) {
  return (
    <main
      style={{
        flex: 1,
        maxHeight: '100dvh',
        overflowY: 'auto',
        boxSizing: 'border-box',
        paddingBottom: 24,
        background: 'var(--bg)',
      }}
    >
      {children}
    </main>
  )
}
