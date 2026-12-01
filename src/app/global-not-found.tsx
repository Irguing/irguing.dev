import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = { title: '404 · Irguing Frautes' }

export default function GlobalNotFound() {
  return (
    <html lang="es" data-theme="dark">
      <body>
        <main className="mx-auto max-w-xl px-6 py-24">
          <p className="font-display text-7xl text-accent">404</p>
          <h1 className="mt-6 text-2xl font-semibold">Esta página no existe.</h1>
          <p lang="en" className="mt-2 text-muted">This page doesn&apos;t exist.</p>
          <p className="mt-8 flex gap-4">
            <Link href="/es" className="underline underline-offset-4">Ir al inicio</Link>
            <Link href="/en" lang="en" className="underline underline-offset-4">Go home</Link>
          </p>
        </main>
      </body>
    </html>
  )
}
