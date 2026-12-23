import { Link, One } from 'one'
import { formatDate, type Entry } from '../lib/entries'
import { Photo } from './Photo'

export function EntryGrid({ entries }: { entries: readonly Entry[] }) {
  return (
    <ul
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
        gap: 12,
        margin: 0,
        padding: 0,
        listStyle: 'none',
      }}
    >
      {entries.map((entry) => (
        <li key={entry.id}>
          <EntryCard entry={entry} />
        </li>
      ))}
    </ul>
  )
}

function EntryCard({ entry }: { entry: Entry }) {
  const date = formatDate(entry.createdAt)
  const label = entry.note || '記録'
  return (
    <One.Zoom.Source id={entry.id}>
      <Link
        href={`/entries/${entry.id}`}
        zoom={entry.id}
        aria-label={`${label} ${date}`}
        style={{ display: 'block', color: 'var(--text)', textDecorationLine: 'none' }}
      >
        <Photo name={entry.photo} alt="" style={{ aspectRatio: 1, borderRadius: 14 }} />
        <div style={{ marginTop: 6, fontSize: 15, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {label}
        </div>
        <div style={{ fontSize: 12, color: 'var(--muted)' }}>{date}</div>
      </Link>
    </One.Zoom.Source>
  )
}
