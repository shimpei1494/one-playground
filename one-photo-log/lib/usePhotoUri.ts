import { photoFileUri } from './photoFiles'

export type PhotoUri = { uri: string | null; isMissing: boolean }

/** 保存した写真を<img>で表示できるURIにする。ネイティブはファイルをそのまま読める。 */
export function usePhotoUri(name: string): PhotoUri {
  return { uri: photoFileUri(name), isMissing: false }
}
