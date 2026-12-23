import '../components/theme.css'
import { Head, Presentations } from 'one'
import { AppStack } from '../components/AppStack'
import { WebSheet } from '../components/WebSheet.web'

export default function Layout() {
  return (
    <>
      <Head>
        <title>フォト記録</title>
      </Head>
      <Presentations web={{ sheet: WebSheet }}>
        <AppStack />
      </Presentations>
    </>
  )
}
