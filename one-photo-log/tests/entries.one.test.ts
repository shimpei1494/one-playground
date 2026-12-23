import { expect, open, test } from 'one/test'
import { addEntry, parseEntries, removeEntry, updateNote } from '../lib/entries'

const lunch = { id: 'a', photo: 'a.jpg', note: '昼ごはん', createdAt: 1000 }
const walk = { id: 'b', photo: 'b.jpg', note: '散歩', createdAt: 2000 }

test('新しい記録が先頭に並び、元の配列は変わらない', () => {
  const before = [walk]
  expect(addEntry(before, lunch).map((entry) => entry.id)).toEqual(['b', 'a'])
  expect(before.length).toBe(1)
})

test('メモの変更と削除は指定した記録だけに効く', () => {
  expect(updateNote([walk, lunch], 'a', '夕ごはん').map((entry) => entry.note)).toEqual(['散歩', '夕ごはん'])
  expect(removeEntry([walk, lunch], 'a')).toEqual([walk])
})

test('壊れた保存データは捨てて読み込む', () => {
  expect(parseEntries('{')).toEqual([])
  expect(parseEntries(JSON.stringify([lunch, { id: 1 }]))).toEqual([lunch])
})

test('一覧から詳細を開き、メモを編集して削除する', async () => {
  // Webではキーに「One.Storage.」が付くので、両方の形で用意する。
  const saved = JSON.stringify([lunch])
  const app = await open({ path: '/', storage: { entries: saved, 'One.Storage.entries': saved } })
  await app.getByText('昼ごはん').tap()
  // 拡大アニメーションの途中のタップは無視されるので、終わるまで待つ。
  await app.clock.advance(1000)
  await app.getByRole('button', { name: 'メモを編集' }).tap()
  await app.clock.settle()
  await app.getByRole('textbox', { name: 'メモ' }).fill('カレー')
  await app.getByRole('button', { name: 'メモを保存' }).tap()
  await app.clock.settle()
  // 詳細の下に一覧が残っていると、同じメモが2か所に見える。
  expect((await app.getByText('カレー').count()) > 0).toBe(true)
  await app.getByRole('button', { name: '削除' }).tap()
  await app.clock.settle()
  await app.getByRole('button', { name: '削除する' }).tap()
  await app.clock.settle()
  await expect(app.getByText('まだ記録がありません')).toExist()
})

test('追加画面を開くと写真の選び方が出る', async () => {
  const app = await open('/')
  await app.getByRole('button', { name: '最初の記録を付ける' }).tap()
  await app.clock.settle()
  await expect(app.getByRole('button', { name: '写真を選ぶ' })).toExist()
  await expect(app.getByRole('button', { name: '撮影する' })).toExist()
})
