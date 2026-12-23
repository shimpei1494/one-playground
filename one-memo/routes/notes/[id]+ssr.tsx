import { useLoader, type LoaderProps } from 'one'

export async function loader({ params }: LoaderProps<{ id: string }>) {
  return { title: `Note ${params.id}` }
}

export default function NotePage() {
  const { title } = useLoader(loader)
  return <h1>{title}</h1>
}
