import { useState } from 'react'
import { One, Stack, useRouter } from 'one'
import { Screen } from '../components/Screen'
import { column, noteField, primaryButton, secondaryButton } from '../components/styles'
import { createEntry } from '../lib/entryStore'
import { pickPhoto, type PhotoSource } from '../lib/pickPhoto'

const isWeb = process.env.ONE_PLATFORM === 'web'
// Mac版は文字だけのツールバーのボタンが空白になるので、Webと同じく本文に保存ボタンを置く。
const hasInlineSave = isWeb || process.env.ONE_PLATFORM === 'macos'

const FAILURES: Record<PhotoSource, string> = {
  camera: 'カメラを使えませんでした。写真から選んでください。',
  library: '写真を読み込めませんでした。',
}

export default function NewEntry() {
  const router = useRouter()
  const [photoUri, setPhotoUri] = useState<string | null>(null)
  const [note, setNote] = useState('')
  const [isBusy, setIsBusy] = useState(false)
  const [message, setMessage] = useState('')

  async function choose(source: PhotoSource) {
    setIsBusy(true)
    setMessage('')
    try {
      const result = await pickPhoto(source)
      if (result.status === 'picked') setPhotoUri(result.uri)
      if (result.status === 'denied') setMessage('カメラが許可されていません。設定アプリで許可できます。')
    } catch (error) {
      console.error(error)
      setMessage(FAILURES[source])
    } finally {
      setIsBusy(false)
    }
  }

  async function save() {
    if (!photoUri) return
    setIsBusy(true)
    try {
      await createEntry(photoUri, note.trim())
      One.Haptics.notification('success')
      // 一覧が履歴にあれば戻り、URLを直接開いたときは一覧へ進む。
      void router.navigate('/')
    } catch (error) {
      console.error(error)
      setMessage('保存できませんでした。空き容量を確認してください。')
      setIsBusy(false)
    }
  }

  const canSave = photoUri !== null && !isBusy

  return (
    <Screen>
      {!hasInlineSave && (
        // キーボードが出ていても押せるように、スマホでは保存を上のバーに置く。
        <Stack.Toolbar placement="right">
          <Stack.Toolbar.Button disabled={!canSave} onClick={() => void save()}>
            保存
          </Stack.Toolbar.Button>
        </Stack.Toolbar>
      )}
      <div style={column}>
        {isWeb && <h1 style={{ margin: 0, fontSize: 24 }}>新しい記録</h1>}
        {photoUri && (
          <img
            src={photoUri}
            alt="選んだ写真"
            style={{ display: 'block', width: '100%', height: 260, objectFit: 'cover', borderRadius: 14 }}
          />
        )}
        <div style={{ display: 'flex', gap: 12 }}>
          <button type="button" disabled={isBusy} style={{ ...secondaryButton, flex: 1 }} onClick={() => void choose('library')}>
            写真を選ぶ
          </button>
          <button type="button" disabled={isBusy} style={{ ...secondaryButton, flex: 1 }} onClick={() => void choose('camera')}>
            撮影する
          </button>
        </div>
        <textarea
          aria-label="メモ"
          placeholder="メモ（なくてもOK）"
          style={noteField}
          value={note}
          onChange={(event) => setNote(event.currentTarget.value)}
        />
        {message && (
          <p role="alert" style={{ margin: 0, color: 'var(--danger)' }}>
            {message}
          </p>
        )}
        {hasInlineSave && (
          <button
            type="button"
            disabled={!canSave}
            style={{ ...primaryButton, opacity: canSave ? 1 : 0.45 }}
            onClick={() => void save()}
          >
            保存
          </button>
        )}
      </div>
    </Screen>
  )
}
