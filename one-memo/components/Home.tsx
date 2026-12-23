import { useState } from 'react'
import { Link, One } from 'one'

type Note = { id: string; text: string }

function load(): Note[] {
  const raw = One.Storage.getItem('notes')
  return raw ? (JSON.parse(raw) as Note[]) : []
}

export default function Home() {
  const [notes, setNotes] = useState<Note[]>(load)
  const [text, setText] = useState('')

  function save(next: Note[]) {
    setNotes(next)
    One.Storage.setItem('notes', JSON.stringify(next))
  }

  return (
    <main
      style={{
        padding: 24,
        paddingTop: 'calc(24px + env(safe-area-inset-top, 0px))',
        paddingBottom: 'calc(24px + env(safe-area-inset-bottom, 0px))',
        fontFamily: 'system-ui',
      }}
    >
      <h1>メモ</h1>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          aria-label="本文"
          style={{ flex: 1, minWidth: 0, padding: 8, border: '1px solid #767676', borderRadius: 8 }}
          value={text}
          onChange={(e) => setText(e.currentTarget.value)}
        />
        <button
          type="button"
          onClick={() => {
            if (!text) return
            save([...notes, { id: String(Date.now()), text }])
            setText('')
          }}
        >
          追加
        </button>
      </div>
      <ul>
        {notes.map((n) => (
          <li key={n.id}>
            <span>{n.text}</span>
            <button type="button" aria-label={`削除 ${n.text}`} onClick={() => save(notes.filter((x) => x.id !== n.id))}>
              削除
            </button>
          </li>
        ))}
      </ul>
      <Link href="/notes/42">詳細</Link>
    </main>
  )
}
