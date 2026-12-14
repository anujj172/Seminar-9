import { useEffect, useRef, useState } from 'react'
import { journey, nextSteps } from './data.js'
import CoffeeSection from './CoffeeSection.jsx'
import CoverflowCarousel from '@/components/ui/coverflow-carousel'

// Нэрний дээрх дүрс. Өөр emoji тавихыг хүсвэл зөвхөн энийг солино.
const AVATAR = '🚀'
// Хэдэн пикселээс дээш чирвэл шат шилжих вэ
const SWIPE_MIN = 50

export default function App() {
  const [active, setActive] = useState(0)
  const last = journey.length - 1

  // Чирэх / дарах хөдөлгөөний төлөв (дахин зурахад нөлөөлөхгүй тул ref)
  const gesture = useRef({ x: 0, changed: false, moved: false })
  const wheelAt = useRef(0)

  // Дээд цэс дарж үсрэх үед гарчиг цэсийн дор нуугдахгүй
  useEffect(() => {
    const root = document.documentElement
    root.style.scrollPaddingTop = '76px'
    return () => {
      root.style.scrollPaddingTop = ''
    }
  }, [])

  const step = (dir) => setActive((a) => Math.min(last, Math.max(0, a + dir)))

  // Карусель өөрөө шат сольсон бол тэмдэглэнэ (давхар шилжихээс сэргийлнэ)
  function handleIndexChange(i) {
    gesture.current.changed = true
    setActive(i)
  }

  function onPointerDown(e) {
    gesture.current = { x: e.clientX, changed: false, moved: false }
  }

  function onPointerMove(e) {
    if (Math.abs(e.clientX - gesture.current.x) > 6) gesture.current.moved = true
  }

  function onPointerUp(e) {
    const g = gesture.current
    const dx = e.clientX - g.x
    if (Math.abs(dx) < SWIPE_MIN) return
    // Зүүн тийш чирвэл дараагийн шат, баруун тийш чирвэл өмнөх шат
    setTimeout(() => {
      if (!g.changed) step(dx < 0 ? 1 : -1)
    }, 40)
  }

  // Трекпад / хулганын хажуу гүйлгэлт
  function onWheel(e) {
    if (Math.abs(e.deltaX) < 30 || Math.abs(e.deltaX) < Math.abs(e.deltaY)) return
    const now = Date.now()
    if (now - wheelAt.current < 450) return
    wheelAt.current = now
    step(e.deltaX > 0 ? 1 : -1)
  }

  // Carousel-ийн картууд journey массиваас map()-аар үүснэ (HTML-д гараар бичихгүй)
  const journeyItems = journey.map((item, i) => ({
    id: String(item.step),
    content: (
      <article
        className="cf-card"
        onClick={() => {
          // Хажуугийн картыг дарахад тэр шат төвд ирнэ (чирсний дараах дарлтыг тооцохгүй)
          if (!gesture.current.moved && i !== active) setActive(i)
        }}
      >
        <div className="cf-top">
          <span className="cf-badge">Шат {item.step}</span>
          <span className="cf-count">
            {i + 1} / {journey.length}
          </span>
        </div>
        <h3 className="cf-title">{item.title}</h3>
        <p className="cf-text">{item.learned}</p>
        <pre className="cf-code"><code>{item.code}</code></pre>
      </article>
    ),
  }))

  return (
    <>
      {/* Дээд навигаци: <header>-ээс гадна байрлуулсан тул хуудас даяар дэлгэцийн дээр наалдсан хэвээр байна */}
      <nav className="topbar" aria-label="Үндсэн цэс">
        <div className="page-container topbar-inner">
          <a href="#top" className="brand">
            <span className="brand-dot" aria-hidden="true" />
            Анужин
          </a>
          <div className="topbar-links">
            <a href="#journey">Аялал</a>
            <a href="#bug">Алдаа</a>
            <a href="#next">Дараагийн алхам</a>
            <a href="#coffee" className="topbar-cta">☕ Кофе</a>
          </div>
        </div>
      </nav>

      <header>
        {/* 01 Нүүр хэсэг */}
        <div id="top" className="hero">
          <div className="page-container hero-grid">
            <div className="hero-text">
              <p className="hero-pill">
                <span className="pulse" aria-hidden="true" />
                SWE334 · Интернэт програмчлал
              </p>
              <h1>
                Сайн уу, би <span className="hl">Анужин</span>
              </h1>
              <p className="tagline">
                Энэ хичээл надад өөрийн гараар сайт бүтээж, бусдад нээлттэй болгох боломжийг олгосон. Мөн эхнээс нь
                сайт хийж, түүнийгээ амжилттай ажиллуулж үзсэн нь миний хувьд том туршлага болсон. Энэ хичээлээр би
                санаагаа бодит сайт болгож чаддаг гэдгээ ойлгосон.
              </p>
              <div className="hero-actions">
                <a href="#journey" className="btn btn-primary">Миний аяллыг үзэх</a>
                <a href="#coffee" className="btn btn-ghost">☕ Кофе авч өгөх</a>
              </div>
            </div>

            <div className="hero-card">
              <span className="hero-avatar" role="img" aria-label="Анужины дүрс">
                {AVATAR}
              </span>
              <p className="hero-card-name">Анужин</p>
              <p className="hero-card-role">СЭЗИС · Мэдээллийн систем</p>
              <dl className="stats">
                <div>
                  <dt>Шат</dt>
                  <dd>14</dd>
                </div>
                <div>
                  <dt>Сонгосон</dt>
                  <dd>{journey.length}</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>React</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* 02 Миний аялал — Coverflow carousel */}
        <section id="journey" className="section muted journey">
          <div className="page-container">
            <div className="section-head">
              <h2>Миний аялал</h2>
              <p className="lead">
                14 шатны аяллын туршид олон зүйл сурсан ч хамгийн их зүйл өгсөн {journey.length} шатаа энд цуглуулав.
                Шат бүр дээр юу ойлгосон, ямар код бичсэнээ товч үлдээлээ.
              </p>
            </div>
          </div>

          <div
            className="carousel-wrap select-none"
            style={{ touchAction: 'pan-y' }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onWheel={onWheel}
          >
            <CoverflowCarousel
              items={journeyItems}
              index={active}
              onIndexChange={handleIndexChange}
              label="Миний аялал — шатууд"
              prevLabel="Өмнөх"
              nextLabel="Дараах"
              spacing={230}
              rotation={40}
              depth={160}
              scaleStep={0.12}
              stageClassName="h-[430px]"
              cardClassName="h-[400px] w-[min(310px,80vw)] cursor-grab active:cursor-grabbing"
            />
          </div>

          {/* Шатны цэгүүд */}
          <div className="dots" role="group" aria-label="Шат сонгох">
            {journey.map((item, i) => (
              <button
                key={item.step}
                type="button"
                className={'dot' + (i === active ? ' active' : '')}
                aria-label={`Шат ${item.step}: ${item.title}`}
                aria-current={i === active ? 'step' : undefined}
                onClick={() => setActive(i)}
              />
            ))}
          </div>

          <p className="small" style={{ textAlign: 'center', marginTop: 14, opacity: 0.7 }}>
            Картыг чирж, дарж эсвэл ← → товчоор шилжүүлнэ
          </p>
        </section>

        {/* 03 Хамгийн их гацсан алдаа */}
        <section id="bug" className="section">
          <div className="page-container">
            <h2>Хамгийн их гацсан алдаа</h2>
            <div className="bug-grid">
              <div className="panel">
                <h3>Шинж тэмдэг</h3>
                <p>
                  Миний компьютер дээр сайт хэвийн ажиллаж байсан ч Vercel-д байршуулсны дараа
                  өгөгдөл огт гарахгүй, хуудас хоосон харагдаж байсан.
                </p>
                <h3>Аль давхаргад?</h3>
                <p>
                  Код биш, <strong>deploy / тохиргооны давхаргад</strong>. Supabase-ийн URL болон
                  түлхүүрийг <code>.env</code> файлд хадгалсан ч тэр файл GitHub руу ороогүй тул
                  Vercel дээр орчны хувьсагч байхгүй байсан.
                </p>
              </div>
              <ol className="panel fix-steps">
                <li>
                  <strong>Алдааг давтаж харах.</strong> Локал дээр ажиллаж, Vercel дээр ажиллахгүй
                  байгааг тогтоосон.
                </li>
                <li>
                  <strong>Console / Network шалгах.</strong> DevTools-ийн Console-д “supabaseUrl is
                  required” гэсэн улаан алдаа гарч байсан.
                </li>
                <li>
                  <strong>Давхаргаа олох.</strong> Код биш, орчны хувьсагч дутуу байгааг ойлгосон.
                </li>
                <li>
                  <strong>Засаад дахин шалгах.</strong> Vercel → Settings → Environment Variables
                  хэсэгт <code>VITE_</code>-ээр эхэлсэн хувьсагчдыг нэмээд дахин deploy хийхэд
                  ажилласан.
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* 04 Дараагийн алхам */}
        <section id="next" className="section muted">
          <div className="page-container">
            <h2>Дараагийн алхам</h2>
            <ul className="next-list">
              {nextSteps.map((s) => (
                <li key={s.title} className="panel next-item">
                  <span className="next-icon" aria-hidden="true">{s.icon}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 05 Надад кофе аваад өгөөч */}
        <CoffeeSection />
      </main>

      <footer className="footer">
        <div className="page-container">
          <p>© {new Date().getFullYear()} Анужин · СЭЗИС · SWE334 Интернэт програмчлал</p>
          <p className="small">React + Vite-ээр бүтээж, Vercel дээр байршуулав.</p>
        </div>
      </footer>
    </>
  )
}