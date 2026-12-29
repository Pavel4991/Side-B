import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b bg-background">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-4">
        <Link href="/" aria-label="Side B — на главную">
          <span className="text-[22px] font-extrabold uppercase">Side B</span>
        </Link>
        <nav
          aria-label="Основная навигация"
          className="items-center text-xs uppercase"
        >
          <Link href="/catalog">Каталог</Link>
        </nav>
      </div>
    </header>
  )
}
