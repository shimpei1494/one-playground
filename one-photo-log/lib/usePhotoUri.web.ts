import { useEffect, useState } from 'react'
import { One } from 'one'
import { photoFileUri } from './photoFiles.web'
import type { PhotoUri } from './usePhotoUri'

const LOADING: PhotoUri = { uri: null, isMissing: false }

/** Web版。<img>はopfs://を読めないので、中身を読み出してblob URLを作る。 */
export function usePhotoUri(name: string): PhotoUri {
  const [photo, setPhoto] = useState<PhotoUri>(LOADING)

  useEffect(() => {
    let isActive = true
    let created: string | null = null

    async function load() {
      try {
        const bytes = await new One.FileSystem.File(photoFileUri(name)).bytes()
        if (!isActive) return
        created = URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: 'image/jpeg' }))
        setPhoto({ uri: created, isMissing: false })
      } catch (error) {
        console.error('写真を読み込めませんでした', error)
        if (isActive) setPhoto({ uri: null, isMissing: true })
      }
    }

    void load()
    return () => {
      isActive = false
      if (created) URL.revokeObjectURL(created)
    }
  }, [name])

  return photo
}
