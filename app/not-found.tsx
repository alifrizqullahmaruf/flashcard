import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="de-ui min-h-dvh flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-4xl font-semibold text-ink mb-4">Halaman tidak ditemukan</h1>
        <Link
          href="/mulai"
          className="text-ink underline underline-offset-4 text-sm hover:text-ink-muted transition-colors"
        >
          Pilih bahasa
        </Link>
      </div>
    </main>
  )
}
