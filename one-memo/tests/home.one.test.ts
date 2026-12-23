import { expect, open, test } from 'one/test'

test('add and delete a note', async () => {
  const app = await open('/')
  await app.getByRole('textbox', { name: '本文' }).fill('牛乳を買う')
  await app.getByRole('button', { name: '追加' }).tap()
  await expect(app.getByText('牛乳を買う')).toExist()
  await app.getByRole('button', { name: '削除 牛乳を買う' }).tap()
  await expect(app.getByText('牛乳を買う')).toHaveCount(0)
})
