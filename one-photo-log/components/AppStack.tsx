import { Stack } from 'one'

export function AppStack() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'フォト記録' }} />
      <Stack.Screen name="entries/[id]" options={{ title: '記録' }} />
      <Stack.Screen name="new" options={{ title: '新しい記録', presentation: 'formSheet' }} />
    </Stack>
  )
}
