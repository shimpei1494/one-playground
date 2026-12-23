import { One } from 'one'
import { shrinkPhoto } from './shrinkPhoto'

export type PhotoSource = 'library' | 'camera'

export type PickResult =
  | { status: 'picked'; uri: string }
  | { status: 'canceled' }
  | { status: 'denied' }

const QUALITY = 0.8

export async function pickPhoto(source: PhotoSource): Promise<PickResult> {
  if (source === 'camera') {
    const permission = await One.ImagePicker.requestCameraPermissions()
    if (!permission.granted) return { status: 'denied' }
  }
  const result =
    source === 'camera'
      ? await One.ImagePicker.launchCamera({ quality: QUALITY })
      : await One.ImagePicker.launchLibrary({ quality: QUALITY })
  const asset = result.canceled ? undefined : result.assets[0]
  if (!asset) return { status: 'canceled' }
  return { status: 'picked', uri: await shrinkPhoto(asset.uri, asset.width) }
}
