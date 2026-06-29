import Link from "next/link";

const samples = [
  {
    href: "/fresh",
    name: "フレッシュ・ナチュラル",
    note: "三和フードテクノ（HP案3）— やわらかい有機的なデザイン",
  },
  {
    href: "/food",
    name: "MIDORI FOODS",
    note: "食品製造・食の安全（要 @react-three 依存）",
  },
  {
    href: "/precision",
    name: "Precision",
    note: "精密加工（要 @react-three 依存）",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-2xl px-6 py-24">
        <h1 className="text-4xl font-bold sm:text-5xl">Samples</h1>
        <p className="mt-3 text-lg text-muted-foreground">サンプルサイト一覧</p>

        <ul className="mt-10 grid gap-4">
          {samples.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="group flex items-center justify-between rounded-lg border p-5 transition-colors hover:bg-muted"
              >
                <span>
                  <span className="block font-semibold">{s.name}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{s.note}</span>
                </span>
                <span className="text-muted-foreground transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
