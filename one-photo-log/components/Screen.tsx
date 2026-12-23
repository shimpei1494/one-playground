import type { ReactNode } from 'react'
import * as UI from 'one/ui'

/** 画面全体の入れ物。ネイティブではOSのスクロールを使う。 */
export function Screen({ children }: { children: ReactNode }) {
  return (
    <UI.Scroll style={{ flex: 1, background: 'var(--bg)' }} keyboardDismissMode="interactive">
      <main style={{ paddingBottom: 'calc(24px + env(safe-area-inset-bottom, 0px))' }}>{children}</main>
    </UI.Scroll>
  )
}
