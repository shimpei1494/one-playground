import { Stack, useRouter } from 'one'
import { EntryGrid } from '../components/EntryGrid'
import { Screen } from '../components/Screen'
import { column, primaryButton } from '../components/styles'
import { useEntries } from '../lib/entryStore'

export default function Home() {
  const entries = useEntries()
  const router = useRouter()
  const openNew = () => void router.push('/new')

  return (
    <Screen>
      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Button icon="plus" onClick={openNew}>
          追加
        </Stack.Toolbar.Button>
      </Stack.Toolbar>
      <div style={{ ...column, maxWidth: 1000 }}>
        {process.env.ONE_PLATFORM === 'web' && <h1 style={{ margin: 0, fontSize: 28 }}>フォト記録</h1>}
        {entries.length > 0 ? (
          <EntryGrid entries={entries} />
        ) : (
          <section style={{ paddingBlock: 64, textAlign: 'center' }}>
            <p style={{ margin: '0 0 16px', color: 'var(--muted)' }}>まだ記録がありません</p>
            <button type="button" style={primaryButton} onClick={openNew}>
              最初の記録を付ける
            </button>
          </section>
        )}
      </div>
    </Screen>
  )
}
