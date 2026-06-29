import Link from "next/link";
import type { Metadata } from "next";

import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";
import {
  IconArrow,
  IconAward,
  IconBeaker,
  IconCheck,
  IconClock,
  IconLeaf,
  IconMail,
  IconPhone,
  IconPin,
  IconShield,
  IconSnow,
  IconTruck,
} from "@/components/icons";
import FoodScene from "./FoodScene";

export const metadata: Metadata = {
  title: "MIDORI FOODS | 食品製造・食の安全",
  description:
    "安全・安心を、毎日の食卓へ。HACCP・FSSC 22000認証の食品製造メーカーのサンプルサイト。OEM/ODM対応。",
};

const nav = [
  { label: "私たちの想い", href: "#mission" },
  { label: "安全への取組", href: "#safety" },
  { label: "製造分野", href: "#fields" },
  { label: "OEM/ODM", href: "#oem" },
];

const stats = [
  { value: 45, suffix: "年", label: "食品製造の歩み" },
  { value: 3, suffix: "工場", label: "国内生産拠点" },
  { value: 680, suffix: "品目", label: "製造アイテム数" },
  { value: 100, suffix: "%", label: "原料トレース率" },
];

const safety = [
  {
    icon: IconShield,
    title: "HACCP / FSSC 22000",
    body: "国際食品安全規格に基づき、危害要因を全工程で管理。第三者監査を毎年受審しています。",
  },
  {
    icon: IconSnow,
    title: "コールドチェーン",
    body: "原料受入から出荷まで温度を一括管理。鮮度と安全をそのままお客様の手元へ。",
  },
  {
    icon: IconBeaker,
    title: "自社検査ラボ",
    body: "微生物・理化学検査を内製化。出荷前の全ロット検査で、品質のばらつきを排除します。",
  },
  {
    icon: IconLeaf,
    title: "サステナブル調達",
    body: "産地と直接連携した原料調達。フードロス削減と環境配慮を両立する生産体制。",
  },
];

const fields = [
  {
    tag: "Ready Meal",
    title: "惣菜・調理済食品",
    body: "毎日の食卓を支える惣菜を、衛生的な専用ラインで大量生産。",
    image:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1100&q=80",
  },
  {
    tag: "Bakery",
    title: "製パン・製菓",
    body: "発酵から焼成まで一貫管理。安定した風味と品質を量産規模で実現。",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1100&q=80",
  },
  {
    tag: "Beverage",
    title: "飲料・調味料",
    body: "充填・殺菌工程の自動化により、無菌環境で安全に製造します。",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=1100&q=80",
  },
];

const flow = [
  { icon: IconLeaf, title: "原料調達", body: "産地直結のトレーサブルな原料。" },
  { icon: IconBeaker, title: "検査・分析", body: "受入時に全ロット品質検査。" },
  { icon: IconShield, title: "衛生製造", body: "HACCP管理下の専用ライン。" },
  { icon: IconTruck, title: "鮮度配送", body: "コールドチェーンで全国へ。" },
];

const certs = ["FSSC 22000", "HACCP", "ISO 22000", "JFS-B", "有機JAS", "ISO 9001"];

export default function FoodPage() {
  return (
    <main className="bg-[#fffdf7] text-stone-900 font-sans">
      {/* ---------------- Header ---------------- */}
      <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-[#fffdf7]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/food" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-green-600 text-white">
              <IconLeaf className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              MIDORI<span className="text-green-600"> FOODS</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-medium text-stone-600 transition-colors hover:text-green-700"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-green-700 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-green-800"
          >
            お問い合わせ
            <IconArrow className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden">
        <FoodScene className="pointer-events-none absolute inset-0 h-full w-full" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 py-24 sm:py-32 lg:grid-cols-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-green-700">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Food Manufacturing
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.12] text-balance sm:text-6xl">
              安全を、<br />
              毎日の食卓へ。
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-stone-600">
              FSSC 22000認証の衛生管理と、産地直結の原料調達。
              MIDORI FOODSは、おいしさと安心を量産規模で届ける食品製造パートナーです。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#oem"
                className="inline-flex items-center gap-2 rounded-full bg-green-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-green-700/20 transition-all hover:bg-green-800"
              >
                OEM/ODMを相談する
                <IconArrow className="h-4 w-4" />
              </a>
              <a
                href="#safety"
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/70 px-6 py-3 text-sm font-semibold text-stone-700 transition-colors hover:border-stone-900"
              >
                安全への取組
              </a>
            </div>
          </Reveal>
          <Reveal className="relative hidden lg:block">
            <div className="overflow-hidden rounded-[2rem] border border-stone-200 shadow-2xl shadow-green-900/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80"
                alt="新鮮な野菜が並ぶ食品製造現場"
                className="h-[460px] w-full object-cover"
              />
            </div>
            <div className="animate-float absolute -bottom-6 -left-6 rounded-2xl border border-stone-200 bg-white px-6 py-4 shadow-xl">
              <p className="font-display text-3xl font-bold text-green-700">
                <CountUp to={100} suffix="%" />
              </p>
              <p className="text-xs font-medium text-stone-500">原料トレーサビリティ</p>
            </div>
          </Reveal>
        </div>
        {/* full-bleed hero photo */}
        <div className="relative mx-auto max-w-6xl px-6 pb-16 lg:hidden">
          <Reveal className="overflow-hidden rounded-2xl border border-stone-200 shadow-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=80"
              alt="新鮮な野菜が並ぶ食品製造現場"
              className="h-[280px] w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <section className="border-y border-stone-200 bg-white">
        <Reveal
          stagger
          as="ul"
          className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-14 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <li key={s.label} className="text-center">
              <div className="font-display text-4xl font-bold text-green-700 sm:text-5xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-2 text-sm font-medium text-stone-500">{s.label}</p>
            </li>
          ))}
        </Reveal>
      </section>

      {/* ---------------- Mission ---------------- */}
      <section id="mission" className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="overflow-hidden rounded-[2rem] shadow-2xl shadow-green-900/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=1100&q=80"
              alt="収穫された新鮮な農産物"
              className="h-[420px] w-full object-cover"
            />
          </Reveal>
          <Reveal>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-green-700">
              Our Mission
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
              「あたりまえ」の<br className="hidden sm:block" />
              安全を、技術で守る。
            </h2>
            <p className="mt-5 leading-relaxed text-stone-600">
              食品づくりにおいて、安全は「あって当然」のもの。
              だからこそ私たちは、見えない部分の管理にこそ最大限の技術と手間をかけます。
              産地から食卓まで、すべての工程を見える化し、毎日の安心を支え続けます。
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {["産地直結の原料調達", "全ロット品質検査", "温度の一括管理", "アレルゲン専用ライン"].map(
                (li) => (
                  <li key={li} className="flex items-center gap-2.5 text-stone-700">
                    <IconCheck className="h-5 w-5 flex-none text-green-600" />
                    <span className="text-sm">{li}</span>
                  </li>
                ),
              )}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Safety ---------------- */}
      <section id="safety" className="bg-green-900 text-white">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <Reveal className="max-w-2xl">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-lime-300">
              Food Safety
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
              安全は、仕組みでつくる。
            </h2>
            <p className="mt-4 text-green-100">
              属人的な管理に頼らない。国際規格に基づいた仕組みで、品質を保証します。
            </p>
          </Reveal>
          <Reveal stagger as="ul" className="mt-14 grid gap-6 sm:grid-cols-2">
            {safety.map((s) => (
              <li
                key={s.title}
                className="group rounded-2xl border border-white/10 bg-white/5 p-8 transition-colors hover:bg-white/10"
              >
                <span className="inline-grid h-12 w-12 place-items-center rounded-xl bg-lime-400/15 text-lime-300">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-green-100/90">{s.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------------- Fields ---------------- */}
      <section id="fields" className="mx-auto max-w-6xl px-6 py-24">
        <Reveal className="max-w-2xl">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-green-700">
            Product Fields
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
            幅広い食品分野に対応。
          </h2>
        </Reveal>
        <Reveal stagger as="ul" className="mt-14 grid gap-6 lg:grid-cols-3">
          {fields.map((f) => (
            <li
              key={f.title}
              className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={f.image}
                  alt={`${f.title}の製造イメージ`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-green-700 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  {f.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{f.body}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </section>

      {/* ---------------- Flow ---------------- */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal className="mb-12 text-center">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              産地から食卓までの、4つの約束
            </h2>
          </Reveal>
          <Reveal stagger as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {flow.map((f, i) => (
              <li key={f.title} className="relative rounded-2xl bg-green-50/60 p-6">
                <span className="font-display text-sm font-bold text-green-300">
                  0{i + 1}
                </span>
                <span className="mt-3 inline-grid h-11 w-11 place-items-center rounded-xl bg-green-600 text-white">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-stone-600">{f.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------------- Certs marquee ---------------- */}
      <section className="border-y border-stone-200 bg-[#fffdf7] py-12">
        <p className="mb-6 text-center text-sm font-medium uppercase tracking-widest text-stone-400">
          食品安全認証
        </p>
        <div className="relative flex overflow-hidden">
          <ul className="flex animate-marquee items-center gap-16 pr-16">
            {[...certs, ...certs, ...certs].map((c, i) => (
              <li
                key={`${c}-${i}`}
                className="flex flex-none items-center gap-2 font-display text-xl font-bold text-stone-400"
              >
                <IconAward className="h-6 w-6 text-green-500" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- OEM CTA ---------------- */}
      <section
        id="oem"
        className="relative overflow-hidden bg-green-700 text-white"
      >
        <div className="absolute inset-0 bg-dots opacity-20" />
        <div className="relative mx-auto max-w-6xl px-6 py-24" id="contact">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-lime-300">
                OEM / ODM
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-5xl text-balance">
                あなたのブランドを、<br />
                私たちが製造します。
              </h2>
              <p className="mt-5 max-w-md text-lg text-green-100">
                小ロット試作から大量生産まで。レシピ開発・原料調達・パッケージまで一括対応します。
              </p>
            </Reveal>
            <Reveal className="flex flex-col gap-4 lg:items-end">
              <div className="flex items-center gap-3 rounded-xl bg-white/10 px-5 py-3">
                <IconClock className="h-5 w-5 text-lime-300" />
                <span className="text-sm">最短2週間で試作サンプルをお届け</span>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-green-800 transition-transform hover:-translate-y-0.5"
                >
                  <IconMail className="h-5 w-5" /> 製造を相談する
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
        </div>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer className="bg-stone-900 text-stone-400">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <span className="font-display text-xl font-bold text-white">MIDORI FOODS</span>
            <p className="mt-3 text-sm leading-relaxed">
              安全・安心の食品製造メーカー。<br />
              産地から食卓まで、おいしさをまっすぐに。
            </p>
          </div>
          <FooterCol title="製造分野" items={["惣菜・調理済食品", "製パン・製菓", "飲料・調味料", "冷凍食品"]} />
          <FooterCol title="会社情報" items={["会社概要", "工場案内", "品質方針", "採用情報"]} />
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-white">
              本社・工場
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2">
                <IconPin className="h-5 w-5 flex-none text-green-400" />
                北海道札幌市中央区0-0-0
              </li>
              <li className="flex gap-2">
                <IconPhone className="h-5 w-5 flex-none text-green-400" />
                0120-000-000
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-6 text-center text-xs text-stone-500">
          © 2026 MIDORI FOODS Co., Ltd. — サンプルデモサイト
        </div>
      </footer>
    </main>
  );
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
