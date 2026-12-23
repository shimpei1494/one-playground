import { One } from 'one'

const MAX_WIDTH = 1600

/** 大きな写真を縮めて、保存容量と一覧の表示を軽くする。 */
export async function shrinkPhoto(uri: string, width: number): Promise<string> {
  if (width <= MAX_WIDTH) return uri
  const result = await One.ImageManipulator.transform(uri, {
    resize: { width: MAX_WIDTH },
    format: 'jpeg',
    quality: 0.8,
  })
  return result.uri
}
