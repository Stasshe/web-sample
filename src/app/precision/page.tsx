import Link from "next/link";
import type { Metadata } from "next";

import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";
import {
  IconArrow,
  IconAward,
  IconCheck,
  IconChart,
  IconCog,
  IconFactory,
  IconMail,
  IconPhone,
  IconPin,
  IconShield,
} from "@/components/icons";
import PrecisionScene from "./PrecisionScene";

export const metadata: Metadata = {
  title: "SEIKO METALWORKS | 精密金属加工・産業機器",
  description:
    "ミクロン単位の精度で、世界のものづくりを支える。精密金属加工・産業機器メーカーのサンプルサイト。",
};

const nav = [
  { label: "強み", href: "#strengths" },
  { label: "技術", href: "#tech" },
  { label: "実績", href: "#works" },
  { label: "会社情報", href: "#company" },
];

const stats = [
  { value: 1, suffix: "μm", label: "加工精度", decimals: 0, prefix: "±" },
  { value: 58, suffix: "年", label: "創業からの歩み" },
  { value: 1200, suffix: "社", label: "取引実績" },
  { value: 99.98, suffix: "%", label: "品質合格率", decimals: 2 },
];

const strengths = [
  {
    icon: IconCog,
    title: "超精密加工",
    body: "5軸マシニングセンタと自社開発の治具により、±1μmの加工精度を量産レベルで実現します。",
  },
  {
    icon: IconShield,
    title: "一貫品質保証",
    body: "材料受入から最終検査まで、全工程をトレース。三次元測定機による全数検査体制を構築。",
  },
  {
    icon: IconFactory,
    title: "多品種・短納期",
    body: "段取り自動化と生産スケジューラの統合で、試作1個から量産まで最短48時間で対応します。",
  },
  {
    icon: IconChart,
    title: "工程の見える化",
    body: "全設備をIoTで接続し、稼働・品質データをリアルタイム分析。歩留まりを継続的に改善。",
  },
];

const tech = [
  {
    tag: "Aerospace",
    title: "航空宇宙部品",
    body: "難削材のチタン・インコネルを高精度で。AS9100準拠の品質マネジメント。",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1100&q=80",
  },
  {
    tag: "Semiconductor",
    title: "半導体製造装置部品",
    body: "クリーン環境での精密組立。真空・超高純度に対応した表面処理技術。",
    image:
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=1100&q=80",
  },
  {
    tag: "Medical",
    title: "医療機器コンポーネント",
    body: "生体適合材料の微細加工。ISO 13485に基づくバリデーション体制。",
    image:
      "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1100&q=80",
  },
];

const works = [
  { metric: "-32%", label: "加工コスト削減", note: "車載センサー筐体の工法転換" },
  { metric: "4.5倍", label: "生産能力向上", note: "産業ロボット減速機部品の自動化" },
  { metric: "0件", label: "市場不良", note: "医療用シャフト 量産2年間" },
];

const certs = ["ISO 9001", "ISO 14001", "AS9100", "ISO 13485", "IATF 16949"];

export default function PrecisionPage() {
  return (
    <main className="bg-white text-slate-900 font-sans">
      {/* ---------------- Header ---------------- */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/precision" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-blue-600 text-white">
              <IconCog className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              SEIKO<span className="text-blue-600">.</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-600"
          >
            お問い合わせ
            <IconArrow className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden bg-slate-50">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <PrecisionScene className="pointer-events-none absolute inset-0 h-full w-full" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 py-24 sm:py-32 lg:grid-cols-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-700">
              <IconSparkleDot /> Precision Manufacturing
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] text-balance sm:text-6xl">
              ミクロンが、<br />
              世界の標準を<br />
              つくる。
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-600">
              ±1μmの精度で、航空宇宙から半導体・医療まで。
              SEIKO METALWORKSは、最先端のものづくりを支える精密加工パートナーです。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-blue-600/30"
              >
                技術相談をする
                <IconArrow className="h-4 w-4" />
              </a>
              <a
                href="#works"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-900"
              >
                導入実績を見る
              </a>
            </div>
          </Reveal>
        </div>
        {/* hero photo strip */}
        <div className="relative mx-auto max-w-6xl px-6 pb-16">
          <Reveal className="overflow-hidden rounded-2xl border border-slate-200 shadow-2xl shadow-slate-900/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1600&q=80"
              alt="精密加工を行う工場の生産ライン"
              className="h-[280px] w-full object-cover sm:h-[420px]"
            />
          </Reveal>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <section className="border-y border-slate-200 bg-white">
        <Reveal
          stagger
          as="ul"
          className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-14 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <li key={s.label} className="text-center">
              <div className="font-display text-4xl font-bold text-blue-600 sm:text-5xl">
                <CountUp
                  to={s.value}
                  decimals={s.decimals ?? 0}
                  prefix={s.prefix ?? ""}
                  suffix={s.suffix}
                />
              </div>
              <p className="mt-2 text-sm font-medium text-slate-500">{s.label}</p>
            </li>
          ))}
        </Reveal>
      </section>

      {/* ---------------- Strengths ---------------- */}
      <section id="strengths" className="mx-auto max-w-6xl px-6 py-24">
        <Reveal className="max-w-2xl">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
            Our Strengths
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
            精度・品質・スピードを、<br className="hidden sm:block" />
            すべて妥協しない。
          </h2>
        </Reveal>
        <Reveal stagger as="ul" className="mt-14 grid gap-6 sm:grid-cols-2">
          {strengths.map((s) => (
            <li
              key={s.title}
              className="group rounded-2xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-600/5"
            >
              <span className="inline-grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-slate-600">{s.body}</p>
            </li>
          ))}
        </Reveal>
      </section>

      {/* ---------------- Tech / Industries ---------------- */}
      <section id="tech" className="bg-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal className="max-w-2xl">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Industries
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
              最先端の現場が、私たちを選ぶ理由。
            </h2>
            <p className="mt-4 text-slate-300">
              要求精度の高い領域でこそ、SEIKOの技術は真価を発揮します。
            </p>
          </Reveal>
          <Reveal stagger as="ul" className="mt-14 grid gap-6 lg:grid-cols-3">
            {tech.map((t) => (
              <li
                key={t.title}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5"
              >
                <div className="relative h-52 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={t.image}
                    alt={`${t.title}の現場`}
                    className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-cyan-400 px-3 py-1 text-xs font-bold uppercase tracking-wide text-slate-900">
                    {t.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{t.body}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------------- Works / metrics ---------------- */}
      <section id="works" className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
              Case Studies
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
              数字で証明する、<br />
              ものづくりの成果。
            </h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              工法転換から自動化まで。お客様の課題に、定量的な成果でお応えしてきました。
              主要プロジェクトの一部をご紹介します。
            </p>
            <ul className="mt-8 space-y-3">
              {["量産設計（DFM）からの伴走支援", "内製化による短納期・コスト最適化", "国際品質規格への対応実績"].map(
                (li) => (
                  <li key={li} className="flex items-start gap-3 text-slate-700">
                    <IconCheck className="mt-0.5 h-5 w-5 flex-none text-blue-600" />
                    <span>{li}</span>
                  </li>
                ),
              )}
            </ul>
          </Reveal>
          <Reveal stagger as="ul" className="grid gap-5">
            {works.map((w) => (
              <li
                key={w.label}
                className="flex items-center gap-6 rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6"
              >
                <div className="font-display text-4xl font-bold text-blue-600 sm:text-5xl">
                  {w.metric}
                </div>
                <div>
                  <p className="font-display text-lg font-bold">{w.label}</p>
                  <p className="text-sm text-slate-500">{w.note}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------------- Certifications marquee ---------------- */}
      <section id="company" className="border-y border-slate-200 bg-slate-50 py-12">
        <p className="mb-6 text-center text-sm font-medium uppercase tracking-widest text-slate-400">
          認証・品質規格
        </p>
        <div className="relative flex overflow-hidden">
          <ul className="flex animate-marquee items-center gap-16 pr-16">
            {[...certs, ...certs, ...certs, ...certs].map((c, i) => (
              <li
                key={`${c}-${i}`}
                className="flex flex-none items-center gap-2 font-display text-xl font-bold text-slate-400"
              >
                <IconAward className="h-6 w-6 text-blue-500" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- CTA / Contact ---------------- */}
      <section id="contact" className="relative overflow-hidden bg-blue-600 text-white">
        <div className="absolute inset-0 bg-dots opacity-20" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold sm:text-5xl text-balance">
              その図面、私たちなら実現できます。
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-blue-100">
              試作1個から量産まで。技術者が直接、最適な工法をご提案します。
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-blue-700 transition-transform hover:-translate-y-0.5"
              >
                <IconMail className="h-5 w-5" /> 無料で見積もり依頼
              </a>
              <a
                href="tel:0120000000"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <IconPhone className="h-5 w-5" /> 0120-000-000
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer className="bg-slate-900 text-slate-400">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <span className="font-display text-xl font-bold text-white">SEIKO METALWORKS</span>
            <p className="mt-3 text-sm leading-relaxed">
              精密金属加工・産業機器の総合メーカー。<br />
              ミクロン単位の品質で、ものづくりの未来を支えます。
            </p>
          </div>
          <FooterCol
            title="事業"
            items={["精密機械加工", "表面処理", "精密組立", "品質保証"]}
          />
          <FooterCol title="会社情報" items={["会社概要", "沿革", "拠点案内", "採用情報"]} />
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-white">
              本社
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2">
                <IconPin className="h-5 w-5 flex-none text-blue-400" />
                愛知県名古屋市中区栄1-0-0
              </li>
              <li className="flex gap-2">
                <IconPhone className="h-5 w-5 flex-none text-blue-400" />
                0120-000-000
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
          © 2026 SEIKO METALWORKS Co., Ltd. — サンプルデモサイト
        </div>
      </footer>
    </main>
  );
}

function IconSparkleDot() {
  return <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />;
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="font-display text-sm font-semibold uppercase tracking-widest text-white">
        {title}
      </p>
      <ul className="mt-4 space-y-2.5 text-sm">
        {items.map((it) => (
          <li key={it}>
            <a href="#" className="transition-colors hover:text-white">
              {it}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
