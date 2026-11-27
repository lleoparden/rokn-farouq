import { useEffect, useState } from 'react'

const IMG = {
  hero: 'https://upload.wikimedia.org/wikipedia/commons/8/88/Farouk-King-.jpg',
  colored: 'https://upload.wikimedia.org/wikipedia/commons/d/db/Farouk-King-colored.jpg',
  farida: 'https://upload.wikimedia.org/wikipedia/commons/7/75/Queen_Farida_1.jpg',
  nazli: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Nazli_Sabri.jpg',
  sisters: 'https://upload.wikimedia.org/wikipedia/commons/7/7f/Farouk_and_his_sisters.jpg',
  wedding:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/ModernEgypt%2C_Farouk_%26_Farida_Marriage%2C_DHP13655-20-2_01.jpg/960px-ModernEgypt%2C_Farouk_%26_Farida_Marriage%2C_DHP13655-20-2_01.jpg',
  y1946:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Farouk_I_1946.jpg/960px-Farouk_I_1946.jpg',
}

const NAV = [
  { href: '#about', label: 'عن الملك' },
  { href: '#life', label: 'حياته' },
  { href: '#family', label: 'العائلة' },
  { href: '#moments', label: 'من الأرشيف' },
  { href: '#footer', label: 'تواصل' },
]

const MOMENTS = [
  { src: IMG.wedding, cap: 'الزفاف الملكي ١٩٣٨' },
  { src: IMG.sisters, cap: 'مع الشقيقات' },
  { src: IMG.y1946, cap: '١٩٤٦' },
]

function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'))
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in')
            io.unobserve(en.target)
          }
        }),
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [light, setLight] = useState<{ src: string; cap: string } | null>(null)

  useReveal()

  useEffect(() => {
    if (!light) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLight(null)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [light])

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b-2 border-gold bg-cream text-ink">
        <div className="mx-auto flex min-h-[60px] max-w-6xl items-center justify-between gap-4 px-5">
          <a href="#top" className="flex items-center gap-2" aria-label="روكن فاروق - الرئيسية">
            <span className="text-gold" aria-hidden>♛♛♛</span>
            <span className="font-display text-xl font-bold text-maroon">روكن فاروق</span>
            <span className="text-xs tracking-[3px] text-maroon" lang="en">ROKN FAROUQ</span>
          </a>
          <button
            className="rounded-lg border border-gold px-2.5 py-0.5 text-xl text-maroon md:hidden"
            aria-expanded={open}
            aria-controls="mainNav"
            aria-label="فتح القائمة"
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
          <nav id="mainNav" aria-label="التنقل الرئيسي" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-[60px] flex-col gap-1 bg-cream px-5 pb-4 md:static md:flex md:flex-row md:gap-6 md:bg-transparent md:p-0`}>
            {NAV.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b-2 border-transparent py-1 text-[#5a4a33] hover:border-maroon hover:text-maroon">
                {l.label}
              </a>
            ))}
          </nav>
          <span className="hidden whitespace-nowrap text-sm text-[#5a4a33] lg:block" lang="en">AR | EN</span>
        </div>
      </header>

      <main id="top">
        <section className="border-b border-gold/40 bg-gradient-to-b from-royal-800 via-royal-900 to-[#0b1a13] py-16 text-center md:py-[72px]">
          <div className="reveal mx-auto max-w-6xl px-5">
            <p className="m-0 font-bold text-gold-soft">أسرة محمد علي — ملوك مصر</p>
            <h1 className="mx-0 mb-2 mt-1 font-display text-5xl drop-shadow-[0_3px_18px_rgba(0,0,0,0.6)] md:text-6xl">عن الملك فاروق</h1>
            <div className="my-4 flex items-center justify-center gap-3 text-gold" aria-hidden>
              <span className="inline-block h-px w-44 bg-gradient-to-r from-transparent via-gold to-transparent" />
              ◆
              <span className="inline-block h-px w-44 bg-gradient-to-r from-transparent via-gold to-transparent" />
            </div>
            <p className="mx-auto mb-6 max-w-xl text-lg text-cream-dark">آخر ملوك مصر من أسرة محمد علي — عهد امتد من ١٩٣٦ إلى ١٩٥٢، بين المحبة الشعبية وتحولات كبرى صنعت تاريخ مصر الحديث.</p>
            <a href="#about" className="inline-block rounded-full bg-gold px-7 py-2 font-bold text-[#1a1408] hover:bg-gold-soft">تعرف على السيرة</a>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 py-14">
          <div className="reveal mx-auto max-w-6xl px-5">
            <div className="rounded-[10px] border border-gold bg-cream p-6 text-ink shadow-[0_24px_60px_rgba(0,0,0,0.45)] outline outline-[3px] outline-double outline-maroon/50 outline-offset-[-12px] md:p-12">
              <h2 className="text-center font-display text-3xl text-maroon md:text-4xl">الملك فاروق</h2>
              <div className="mt-6 grid items-start gap-8 md:grid-cols-[0.9fr_1.1fr]">
                <figure className="m-0">
                  <div className="rotate-[-1.2deg] rounded-md bg-cream p-3 pb-2 shadow-[0_18px_50px_rgba(0,0,0,0.5)] ring-2 ring-gold">
                    <img src={IMG.hero} alt="الملك فاروق الأول بالزي العسكري" className="block h-auto w-full rounded-sm sepia-[0.28]" loading="eager" />
                  </div>
                  <figcaption className="mt-2 text-center text-sm text-ink/70">الملك فاروق الأول (ويكيميديا كومنز)</figcaption>
                </figure>
                <div>
                  <p className="mt-0">وُلد فاروق بن فؤاد في <strong>١١ فبراير ١٩٢٠</strong>، وتولّى عرش مصر والسودان في <strong>٢٨ أبريل ١٩٣٦</strong> عقب وفاة والده الملك فؤاد الأول، ثم توِّج رسميًا في <strong>يوليو ١٩٣٧</strong>. حظي بمحبة شعبية كبيرة، حتى أُطلق عليه <strong>«الملك المحبوب»</strong>.</p>
                  <p>كما كان شغوفًا بجمع اللوحات والمجوهرات والمقتنيات النادرة. وتزوّج الملكة فريدة عام ١٩٣٨ ثم الملكة ناريمان عام ١٩٥١، حتى تنازله عن العرش في <strong>٢٦ يوليو ١٩٥٢</strong>، وتوفي في روما في <strong>١٨ مارس ١٩٦٥</strong>.</p>
                </div>
              </div>
              <p className="mb-0 mt-6 border-t border-maroon/30 pt-4 text-[#6b3a2a]">هذا الأسلوب في الإنفاق والبذخ خلق فجوة بينه وبين الشعب في ظل أوضاع اجتماعية صعبة، فتصاعدت الانتقادات واتهامات الفساد وسوء الإدارة — وهي الصورة الكاملة التي توثقها هذه الصفحة دون تجميل.</p>
            </div>
          </div>
        </section>

        <section id="life" className="scroll-mt-20 py-16">
          <div className="reveal mx-auto max-w-6xl px-5">
            <p className="m-0 mb-1 font-bold text-gold-soft">حياة الملك فاروق</p>
            <h2 className="mb-8 mt-1 font-display text-3xl md:text-4xl">الملك والملكة والأم</h2>
            <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
              {[
                { src: IMG.farida, cap: 'الملكة فريدة' },
                { src: IMG.colored, cap: 'الملك فاروق' },
                { src: IMG.nazli, cap: 'الملكة نازلي' },
              ].map((p) => (
                <figure key={p.cap} className="m-0 text-center">
                  <div className="mx-auto aspect-[3/4] max-w-[250px] overflow-hidden rounded-full border-[6px] border-gold bg-black shadow-[0_16px_40px_rgba(0,0,0,0.5)] outline outline-2 outline-gold/50 outline-offset-[6px]">
                    <img src={p.src} alt={p.cap} loading="lazy" className="h-full w-full object-cover object-top sepia-[0.3]" />
                  </div>
                  <figcaption className="mt-4">{p.cap}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="family" className="scroll-mt-20 py-14">
          <div className="reveal mx-auto max-w-6xl px-5">
            <div className="rounded-[10px] border border-gold bg-cream p-6 text-center text-ink shadow-[0_24px_60px_rgba(0,0,0,0.45)] outline outline-[3px] outline-double outline-maroon/50 outline-offset-[-12px] md:p-12">
              <p className="m-0 font-bold text-gold">العائلة</p>
              <h2 className="mt-1 font-display text-3xl text-maroon md:text-4xl">شجرة العائلة</h2>
              <ol className="mt-6 grid list-none justify-items-center gap-2 p-0" aria-label="شجرة عائلة الملك فاروق">
                <li className="flex flex-wrap items-center justify-center gap-3">
                  <span className="rounded-full border border-gold bg-gold/10 px-4 py-1 font-bold">الملك فؤاد الأول <small className="font-normal text-gold">١٨٦٨ – ١٩٣٦</small></span>
                  <span className="text-xl text-gold" aria-hidden>+</span>
                  <span className="rounded-full border border-gold bg-gold/10 px-4 py-1 font-bold">الملكة نازلي <small className="font-normal text-gold">١٨٩٤ – ١٩٧٨</small></span>
                </li>
                <li className="text-xl leading-none text-gold" aria-hidden>↓</li>
                <li className="flex flex-wrap items-center justify-center gap-3">
                  <span className="rounded-full bg-gold px-4 py-1 font-bold text-[#1a1408]">الملك فاروق الأول <small className="font-normal">١٩٢٠ – ١٩٦٥</small></span>
                  <span className="text-xl text-gold" aria-hidden>+</span>
                  <span className="rounded-full border border-gold bg-gold/10 px-4 py-1 font-bold">الملكة فريدة</span>
                  <span className="text-xl text-gold" aria-hidden>+</span>
                  <span className="rounded-full border border-gold bg-gold/10 px-4 py-1 font-bold">الملكة ناريمان</span>
                </li>
                <li className="text-xl leading-none text-gold" aria-hidden>↓</li>
                <li className="flex flex-wrap items-center justify-center gap-3">
                  <span className="rounded-full border border-gold bg-gold/10 px-4 py-1 font-bold">الملك فؤاد الثاني</span>
                  <span className="rounded-full border border-gold bg-gold/10 px-4 py-1 font-bold">فريال</span>
                  <span className="rounded-full border border-gold bg-gold/10 px-4 py-1 font-bold">فوزية</span>
                  <span className="rounded-full border border-gold bg-gold/10 px-4 py-1 font-bold">فادية</span>
                </li>
              </ol>
              <figure className="m-0 mt-8">
                <div className="mx-auto max-w-[520px] rotate-[1deg] rounded-md bg-cream p-3 pb-2 shadow-[0_18px_50px_rgba(0,0,0,0.5)] ring-2 ring-gold">
                  <img src={IMG.sisters} alt="فاروق مع شقيقاته" loading="lazy" className="block h-auto w-full rounded-sm sepia-[0.28]" />
                </div>
                <figcaption className="mt-2 text-sm text-ink/70">فاروق مع شقيقاته — أرشيف (ويكيميديا كومنز)</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="moments" className="scroll-mt-20 py-16">
          <div className="reveal mx-auto max-w-6xl px-5">
            <p className="m-0 mb-1 font-bold text-gold-soft">من الأرشيف</p>
            <h2 className="mb-8 mt-1 font-display text-3xl md:text-4xl">لقطات من العهد</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MOMENTS.map((g) => (
                <button key={g.cap} onClick={() => setLight(g)} className="overflow-hidden rounded-xl border border-gold/40 bg-gold/[0.07] p-0 font-body text-cream transition hover:-translate-y-1">
                  <img src={g.src} alt={g.cap} loading="lazy" className="h-56 w-full object-cover object-top sepia-[0.25]" />
                  <span className="block p-2 text-center">{g.cap}</span>
                </button>
              ))}
            </div>
            <p className="mt-4 text-cream/65">الصور أرشيفية حرة من ويكيميديا كومنز — التفاصيل في CREDITS.</p>
          </div>
        </section>
      </main>

      <footer id="footer" className="scroll-mt-20 border-t border-gold/40 bg-[#0a1510] py-8">
        <div className="mx-auto grid max-w-6xl gap-2 px-5 text-center">
          <p className="m-0"><span className="text-gold" aria-hidden>♛</span> روكن فاروق — تنفيذ <a className="text-gold-soft" href="https://github.com/lleoparden">Mostafa Eid</a></p>
          <p className="m-0 text-cream/65">التصميم الأصلي من ملف Figma مشترك بموافقة صاحبه. الصور أرشيفية حرة من ويكيميديا كومنز.</p>
          <a className="justify-self-center text-gold-soft" href="#top">العودة للأعلى ↑</a>
        </div>
      </footer>

      {light && (
        <div className="fixed inset-0 z-[99] grid content-center justify-items-center gap-2 bg-black/90 p-8" role="dialog" aria-modal="true" aria-label="عارض الصور" onClick={() => setLight(null)}>
          <button className="absolute left-4 top-4 rounded-lg border border-gold px-3 py-1 text-xl text-gold" aria-label="إغلاق" onClick={() => setLight(null)}>✕</button>
          <img src={light.src} alt={light.cap} className="max-h-[72vh] w-auto max-w-[90vw] rounded border-8 border-cream" />
          <p className="m-0">{light.cap}</p>
        </div>
      )}
    </div>
  )
}
