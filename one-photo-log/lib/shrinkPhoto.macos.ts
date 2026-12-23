/** One 3.20.1の画像加工はMacに対応していないので、元の大きさのまま使う。 */
export async function shrinkPhoto(uri: string, _width: number): Promise<string> {
  return uri
}
