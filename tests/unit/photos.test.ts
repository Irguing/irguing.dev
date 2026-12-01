// @vitest-environment node
import { describe, it, expect } from 'vitest'
import sharp from 'sharp'

const photos = [
  { file: 'public/images/me/irguing.jpg', ratio: 4 / 5 },
  { file: 'public/images/me/irguing-cat.jpg', ratio: 1 },
]

describe('published photos', () => {
  for (const { file, ratio } of photos) {
    it(`${file} carries no EXIF, XMP or IPTC metadata (phone photos embed GPS)`, async () => {
      const meta = await sharp(file).metadata()
      expect(meta.exif).toBeUndefined()
      expect(meta.xmp).toBeUndefined()
      expect(meta.iptc).toBeUndefined()
    })
    it(`${file} has the expected crop`, async () => {
      const { width, height } = await sharp(file).metadata()
      expect(width! / height!).toBeCloseTo(ratio, 2)
      expect(width).toBeLessThanOrEqual(1200)
    })
  }
})
