import { One } from 'one'

/**
 * 写真の置き場所。どのプラットフォームでも同じ関数で読み書きできる。
 * iOSではアプリのフォルダの場所が更新のたびに変わるため、記録にはファイル名だけを残す。
 */
function photoFolder(): string {
  return new URL('photos/', One.FileSystem.getDirectories().documents).href
}

export function photoFileUri(name: string): string {
  return new URL(name, photoFolder()).href
}

export async function savePhoto(id: string, sourceUri: string): Promise<string> {
  const name = `${id}.jpg`
  await One.FileSystem.makeDirectory(photoFolder())
  await One.FileSystem.copy(sourceUri, photoFileUri(name))
  return name
}

export async function deletePhoto(name: string): Promise<void> {
  const uri = photoFileUri(name)
  const info = await One.FileSystem.getInfo(uri)
  if (info.exists) await One.FileSystem.delete(uri)
}
