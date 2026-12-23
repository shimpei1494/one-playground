import { Stack } from 'one'

// One 3.20.1のMac版はシートを開いても中身が表示されないので、普通の画面遷移にする。
const newEntryPresentation = process.env.ONE_PLATFORM === 'macos' ? 'card' : 'formSheet'

export function AppStack() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'フォト記録' }} />
      <Stack.Screen name="entries/[id]" options={{ title: '記録' }} />
      <Stack.Screen name="new" options={{ title: '新しい記録', presentation: newEntryPresentation }} />
    </Stack>
  )
}
