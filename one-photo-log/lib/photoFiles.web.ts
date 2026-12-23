import { One } from 'one'

/** Web版。選んだ写真のblob URLは再読み込みで消えるので、中身をブラウザの保存領域に書く。 */
function photoFolder(): string {
  return new URL('photos/', One.FileSystem.getDirectories().documents).href
}

export function photoFileUri(name: string): string {
  return new URL(name, photoFolder()).href
}

export async function savePhoto(id: string, sourceUri: string): Promise<string> {
  const name = `${id}.jpg`
  const response = await fetch(sourceUri)
  const bytes = new Uint8Array(await response.arrayBuffer())
  await One.FileSystem.makeDirectory(photoFolder())
  await new One.FileSystem.File(photoFileUri(name)).write(bytes)
  return name
}

export async function deletePhoto(name: string): Promise<void> {
  const uri = photoFileUri(name)
  const info = await One.FileSystem.getInfo(uri)
  if (info.exists) await One.FileSystem.delete(uri)
}
