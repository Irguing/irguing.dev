import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Irguing Frautes · Lead Full Stack Developer',
    short_name: 'Irguing Frautes',
    start_url: '/',
    display: 'browser',
    background_color: '#131A2C',
    theme_color: '#131A2C',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
