import { useState } from 'react'
import { Link, useParams, useRouter } from 'one'
import { AlertDialog } from 'one/ui'
import { Photo } from '../../components/Photo'
import { Screen } from '../../components/Screen'
import { column, dangerButton, noteField, primaryButton, secondaryButton } from '../../components/styles'
import { formatDate, type Entry } from '../../lib/entries'
import { deleteEntry, editNote, useEntries } from '../../lib/entryStore'

export default function EntryPage() {
  const { id } = useParams<{ id: string }>()
  const entry = useEntries().find((item) => item.id === id)

  return (
    <Screen>
      <div style={column}>
        {process.env.ONE_PLATFORM === 'web' && (
          <Link href="/" style={{ color: 'var(--accent)' }}>
            一覧へ戻る
          </Link>
        )}
        {entry ? <EntryDetail entry={entry} /> : <p>この記録はありません。</p>}
      </div>
    </Screen>
  )
}

function EntryDetail({ entry }: { entry: Entry }) {
  const [draft, setDraft] = useState<string | null>(null)

  function saveDraft() {
    if (draft !== null) editNote(entry.id, draft.trim())
    setDraft(null)
  }

  return (
    <>
      <Photo name={entry.photo} alt={entry.note || '記録の写真'} fit="contain" style={{ height: 380, borderRadius: 14 }} />
      <time style={{ color: 'var(--muted)', fontSize: 14 }}>{formatDate(entry.createdAt)}</time>
      {draft === null ? (
        <>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{entry.note || 'メモなし'}</p>
          <button type="button" style={secondaryButton} onClick={() => setDraft(entry.note)}>
            メモを編集
          </button>
          <DeleteButton entry={entry} />
        </>
      ) : (
        <>
          <textarea
            aria-label="メモ"
            style={noteField}
            value={draft}
            onChange={(event) => setDraft(event.currentTarget.value)}
          />
          <button type="button" style={primaryButton} onClick={saveDraft}>
            メモを保存
          </button>
        </>
      )}
    </>
  )
}

function DeleteButton({ entry }: { entry: Entry }) {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  function confirmDelete() {
    setIsOpen(false)
    router.navigate('/')
    deleteEntry(entry).catch((error: unknown) => console.error('写真を削除できませんでした', error))
  }

  return (
    <AlertDialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialog.Trigger style={dangerButton}>削除</AlertDialog.Trigger>
      <AlertDialog.Viewport className="dialog-viewport">
        <AlertDialog.Backdrop className="dialog-backdrop" />
        <AlertDialog.Popup className="dialog-popup dialog-alert">
          <AlertDialog.Title>この記録を削除しますか？</AlertDialog.Title>
          <AlertDialog.Description>写真とメモは元に戻せません。</AlertDialog.Description>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
            <AlertDialog.Close style={secondaryButton}>キャンセル</AlertDialog.Close>
            <AlertDialog.Close style={dangerButton} onClick={confirmDelete}>
              削除する
            </AlertDialog.Close>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Viewport>
    </AlertDialog.Root>
  )
}
