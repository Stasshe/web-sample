import type { Metadata } from "next";
import { Manrope, Noto_Sans_JP, Zen_Maru_Gothic } from "next/font/google";

import CountUp from "@/components/CountUp";
import { IconArrow } from "@/components/icons";
import Reveal from "@/components/Reveal";

const display = Zen_Maru_Gothic({
  variable: "--font-zen",
  subsets: ["latin"],
  weight: ["500", "700", "900"],
});
const body = Noto_Sans_JP({
  variable: "--font-noto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});
const accent = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "三和フードテクノ | 毎日の食卓に、おいしいを届けつづける",
  description:
    "惣菜から調味料、その包装まで。素材の良さを活かす仕込みと衛生を守る現場で、安心して食べられる一品をつくる食品製造メーカーのサンプルサイト。OEM/受託対応。",
};

const nav = [
  { label: "事業", href: "#work" },
  { label: "私たちの約束", href: "#promise" },
  { label: "品質", href: "#quality" },
  { label: "会社", href: "#company" },
];

const promise = [
  {
    no: "01",
    title: "毎回、同じおいしさ",
    desc: "配合と工程を数値で管理し、職人の手の感覚をぶれないレシピにしています。",
  },
  {
    no: "02",
    title: "素材を活かす仕込み",
    desc: "下ごしらえを丁寧に。素材本来の香りと食感を残したまま仕上げます。",
  },
  {
    no: "03",
    title: "見て安心、食べて安心",
    desc: "受け入れから出荷まで記録を残し、専任の担当が毎日検査しています。",
  },
];

const work = [
  {
    tag: "MANUFACTURING",
    title: "食品製造",
    desc: "惣菜・調味料・加工食品。少量の試作から日産数万食まで、味を落とさず量をつくります。",
    image:
      "https://images.unsplash.com/photo-1543168256-418811576931?auto=format&fit=crop&w=1100&q=80",
  },
  {
    tag: "PACKAGING",
    title: "包装・パッケージ",
    desc: "鮮度を保ち、棚で目を引く。資材の選定から充填・包装ラインまで設計してつくります。",
    image:
      "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=1100&q=80",
  },
  {
    tag: "OEM / ODM",
    title: "OEM・受託製造",
    desc: "レシピ一行から御社のブランドへ。試作・量産・包装まで一つの窓口でお受けします。",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1100&q=80",
  },
];

const certs = [
  { code: "ISO 9001", name: "品質マネジメント", note: "全工程で国際規格に準拠" },
  { code: "ISO 22000", name: "食品安全", note: "調達から出荷までの安全" },
  { code: "HACCP", name: "衛生管理", note: "危害分析と重要管理点" },
  { code: "FSSC", name: "システム認証", note: "国際標準の安全管理" },
];

const company = [
  { k: "会社名", v: "三和フードテクノ株式会社" },
  { k: "設立", v: "1962年（昭和37年）4月" },
  { k: "資本金", v: "9,800万円" },
  { k: "代表者", v: "代表取締役社長 山田 太郎" },
  { k: "従業員数", v: "480名（2026年4月現在）" },
  { k: "事業内容", v: "食品の製造・加工、包装、OEM/受託" },
  { k: "拠点", v: "本社・○○工場／東日本・西日本・九州" },
];

export default function FreshPage() {
  return (
    <main
      className={`${display.variable} ${body.variable} ${accent.variable} overflow-hidden bg-[#f6f4ea] font-[family-name:var(--font-noto)] text-[#22332a] selection:bg-[#2f8f5b] selection:text-white`}
    >
      {/* ---------------- Header ---------------- */}
      <header className="sticky top-0 z-50 bg-[#f6f4ea]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-14">
          <a href="#top" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#2f8f5b] font-[family-name:var(--font-manrope)] text-[19px] font-extrabold text-white">
              三
            </span>
            <span className="font-[family-name:var(--font-zen)] text-[19px] font-black">
              三和フードテクノ
            </span>
          </a>
          <nav className="flex items-center gap-4 sm:gap-6 lg:gap-8">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="hidden text-sm font-bold text-[#4a5a50] transition-colors hover:text-[#2f8f5b] sm:inline"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-[#2f8f5b] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#267a4c]"
            >
              ご相談
            </a>
          </nav>
        </div>
      </header>

      {/* ---------------- Hero ---------------- */}
      <section id="top" className="relative px-5 pb-12 pt-6 sm:px-8 sm:pb-16 lg:px-14">
        <div className="pointer-events-none absolute -right-16 -top-20 -z-0 h-[380px] w-[380px] rounded-full bg-[#e3efbf]" />
        <div className="pointer-events-none absolute -left-12 bottom-10 -z-0 h-[200px] w-[200px] rounded-full bg-[#cfe7da]" />
        <div className="relative z-[2] mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal stagger>
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2.5 shadow-[0_8px_24px_rgba(34,51,42,0.08)]">
              <span className="h-2 w-2 rounded-full bg-[#2f8f5b]" />
              <span className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.12em] text-[#2f8f5b]">
                SINCE 1962 ・ FOOD &amp; PACKAGING
              </span>
            </div>
            <h1 className="font-[family-name:var(--font-zen)] text-[clamp(40px,5.8vw,82px)] font-black leading-[1.18]">
              毎日の食卓に、
              <br />
              おいしいを
              <br />
              <span className="text-[#2f8f5b]">届けつづける。</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-[2] text-[#4a5a50]">
              惣菜から調味料、その包装まで。素材の良さを活かす仕込みと、衛生を守る現場で、安心して食べられる一品をつくっています。
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#2f8f5b] px-7 py-4 text-[15px] font-bold text-white shadow-[0_12px_28px_rgba(47,143,91,0.3)] transition-colors hover:bg-[#267a4c]"
              >
                試作のご相談 <IconArrow className="h-4 w-4" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center rounded-full bg-white px-7 py-4 text-[15px] font-bold text-[#22332a] transition-colors hover:bg-[#eef1e6]"
              >
                事業を見る
              </a>
            </div>
          </Reveal>
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-[0_30px_60px_rgba(34,51,42,0.16)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1300&q=80"
                alt="調理された料理が並ぶ食卓"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="animate-float absolute -left-5 bottom-8 rounded-[20px] bg-white px-6 py-4 shadow-[0_18px_40px_rgba(34,51,42,0.16)]">
              <div className="font-[family-name:var(--font-manrope)] text-3xl font-extrabold text-[#2f8f5b]">
                <CountUp to={1200} />
                <span className="text-base"> 品目</span>
              </div>
              <div className="mt-1.5 text-xs font-bold text-[#4a5a50]">つくってきた食の数</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Promise ---------------- */}
      <section
        id="promise"
        className="mx-3 rounded-[clamp(28px,4vw,48px)] bg-white px-5 py-14 sm:mx-6 sm:px-8 sm:py-20 lg:px-14 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto mb-10 max-w-xl text-center sm:mb-14">
            <span className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.22em] text-[#2f8f5b]">
              OUR PROMISE
            </span>
            <h2 className="mt-3.5 font-[family-name:var(--font-zen)] text-[clamp(26px,3.4vw,44px)] font-black leading-[1.35]">
              大切にしている、三つのこと
            </h2>
          </Reveal>
          <Reveal stagger as="ul" className="grid gap-5 sm:grid-cols-3 sm:gap-6">
            {promise.map((p) => (
              <li key={p.no} className="rounded-[22px] bg-[#f3f7ec] px-7 py-8">
                <div className="grid h-[52px] w-[52px] place-items-center rounded-2xl bg-[#2f8f5b] font-[family-name:var(--font-manrope)] text-[22px] font-extrabold text-white">
                  {p.no}
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-zen)] text-xl font-bold">
                  {p.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.9] text-[#56655b]">{p.desc}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------------- Work ---------------- */}
      <section
        id="work"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-14 lg:py-28"
      >
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 sm:mb-14">
          <div>
            <span className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.22em] text-[#2f8f5b]">
              OUR BUSINESS
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-zen)] text-[clamp(28px,3.6vw,46px)] font-black">
              事業・製品
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-[1.85] text-[#56655b]">
            企画から量産、その先の包装まで。三つの仕事で、食づくりを支えます。
          </p>
        </Reveal>
        <Reveal stagger as="ul" className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {work.map((w) => (
            <li
              key={w.title}
              className="group overflow-hidden rounded-3xl bg-white shadow-[0_14px_34px_rgba(34,51,42,0.07)]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={w.image}
                  alt={`${w.title}のイメージ`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="px-7 pb-8 pt-6">
                <span className="inline-block rounded-full bg-[#eaf4e4] px-3 py-1.5 font-[family-name:var(--font-manrope)] text-[11px] font-bold tracking-[0.1em] text-[#2f8f5b]">
                  {w.tag}
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-zen)] text-[21px] font-bold">
                  {w.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.85] text-[#56655b]">{w.desc}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </section>

      {/* ---------------- Quality ---------------- */}
      <section
        id="quality"
        className="relative mx-3 overflow-hidden rounded-[clamp(28px,4vw,48px)] bg-[#22332a] text-[#f6f4ea] sm:mx-6"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1700&q=80"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <div className="relative z-[2] mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-14 lg:py-24">
          <Reveal className="max-w-xl">
            <span className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.22em] text-[#9bd4ad]">
              QUALITY &amp; SAFETY
            </span>
            <h2 className="mt-3.5 font-[family-name:var(--font-zen)] text-[clamp(26px,3.6vw,46px)] font-black leading-[1.35] text-white">
              安心して食べられる。
              <br />
              それが、いちばん。
            </h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[#f6f4ea]/75">
              国際規格にもとづく品質管理と、受け入れから出荷までの記録。専任の検査担当が、毎日チェックしています。
            </p>
          </Reveal>
          <Reveal
            stagger
            as="ul"
            className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4"
          >
            {certs.map((q) => (
              <li
                key={q.code}
                className="rounded-[18px] border border-[#f6f4ea]/15 bg-[#f6f4ea]/[0.08] px-6 py-6"
              >
                <div className="font-[family-name:var(--font-manrope)] text-[22px] font-extrabold text-[#9bd4ad]">
                  {q.code}
                </div>
                <div className="mt-2.5 text-sm font-bold text-white">{q.name}</div>
                <div className="mt-1.5 text-[12.5px] leading-[1.65] text-[#f6f4ea]/60">
                  {q.note}
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------------- Company ---------------- */}
      <section
        id="company"
        className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-14 lg:py-28"
      >
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.22em] text-[#2f8f5b]">
              COMPANY
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-zen)] text-[clamp(28px,3.6vw,46px)] font-black">
              会社のこと
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-[1.95] text-[#56655b]">
              本社と四つの生産拠点で、日々の食をつくっています。地域とともに、次の六十年へ。
            </p>
            <div className="mt-6 aspect-[16/10] overflow-hidden rounded-[22px] shadow-[0_16px_38px_rgba(34,51,42,0.1)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80"
                alt="生産拠点の様子"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal stagger as="ul">
            {company.map((row) => (
              <li
                key={row.k}
                className="grid grid-cols-[110px_1fr] gap-4 border-b border-[#22332a]/12 py-4 sm:grid-cols-[128px_1fr]"
              >
                <span className="text-sm font-bold text-[#2f8f5b]">{row.k}</span>
                <span className="text-[14.5px] leading-[1.7] text-[#22332a]">{row.v}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------------- Contact ---------------- */}
      <section id="contact" className="px-3 pb-12 sm:px-6 sm:pb-16">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[clamp(28px,4vw,48px)] bg-[#2f8f5b] px-6 py-14 text-white sm:px-12 sm:py-20 lg:py-28">
          <div className="pointer-events-none absolute -right-10 -top-10 h-[260px] w-[260px] rounded-full bg-white/12" />
          <div className="pointer-events-none absolute -bottom-20 right-36 h-[200px] w-[200px] rounded-full bg-white/10" />
          <Reveal className="relative z-[2] max-w-2xl">
            <h2 className="font-[family-name:var(--font-zen)] text-[clamp(30px,4.4vw,58px)] font-black leading-[1.3]">
              つくりたいもの、
              <br />
              聞かせてください。
            </h2>
            <p className="mt-5 max-w-md text-base leading-[1.95] text-white/90">
              数十食の試作からお受けします。サンプル送付も対応。気になることがあれば、まずはお声がけください。
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-[15px] font-bold text-[#2f8f5b] transition-transform hover:-translate-y-0.5"
              >
                試作のご相談 <IconArrow className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="inline-flex items-center rounded-full border border-white/60 px-8 py-4 text-[15px] font-bold text-white transition-colors hover:bg-white/10"
              >
                会社案内（PDF）
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer className="px-5 pb-10 pt-7 sm:px-8 lg:px-14">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-5">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#2f8f5b] font-[family-name:var(--font-manrope)] text-base font-extrabold text-white">
                三
              </span>
              <span className="font-[family-name:var(--font-zen)] text-lg font-black">
                三和フードテクノ株式会社
              </span>
            </div>
            <p className="mt-3 text-[13px] leading-[1.8] text-[#6a786f]">
              〒000-0000 ○○県○○市○○町1-2-3 ／ TEL 000-000-0000
            </p>
          </div>
          <div className="font-[family-name:var(--font-manrope)] text-xs font-semibold text-[#9aa69e]">
            © 2026 SANWA FOOD TECHNO ／ 営業提案用サンプル
          </div>
        </div>
      </footer>
    </main>
  );
}
