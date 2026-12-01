// Crops, resizes and strips every metadata block (EXIF with GPS, XMP, IPTC) from the two
// portfolio photos. The originals live outside every repo; only these outputs are published.
// Usage: node scripts/prepare-photos.mjs <main-photo> <cat-photo>
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const [mainSrc, catSrc] = process.argv.slice(2)
if (!mainSrc || !catSrc) {
  console.error('Usage: node scripts/prepare-photos.mjs <main-photo> <cat-photo>')
  process.exit(1)
}
mkdirSync('public/images/me', { recursive: true })

// sharp drops all metadata unless .withMetadata()/.keepMetadata() is called; .rotate() first
// bakes in any EXIF orientation so the image does not turn sideways once the tag is gone.
await sharp(mainSrc)
  .rotate()
  .resize(960, 1200, { fit: 'cover', position: 'top' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/images/me/irguing.jpg')

// Square crop: the face and the cat sit in the lower part of the frame.
const cat = await sharp(catSrc).rotate().toBuffer()
const { width, height } = await sharp(cat).metadata()
const side = Math.min(width, height)
await sharp(cat)
  .extract({ left: Math.round((width - side) / 2), top: Math.round((height - side) * 0.72), width: side, height: side })
  .resize(600, 600)
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/images/me/irguing-cat.jpg')

console.log('wrote public/images/me/irguing.jpg and public/images/me/irguing-cat.jpg')
