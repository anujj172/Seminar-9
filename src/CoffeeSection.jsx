import { useEffect, useState } from 'react'
import { coffeeOptions } from './data.js'

const STORAGE_KEY = 'anujin-supporters'
const fmt = (n) => n.toLocaleString('en-US') + '₮'

// localStorage-оос JSON.parse-аар уншина
function loadSupporters() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function CoffeeSection() {
  const [selected, setSelected] = useState(coffeeOptions[0])
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [thanks, setThanks] = useState('')
  const [supporters, setSupporters] = useState(loadSupporters)

  // Жагсаалт өөрчлөгдөх бүрт JSON.stringify-аар хадгална
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(supporters))
    } catch {
      /* хадгалах боломжгүй орчин — алгасна */
    }
  }, [supporters])

  const totalCups = supporters.reduce((sum, s) => sum + s.cups, 0)
  const totalAmount = supporters.reduce((sum, s) => sum + s.price, 0)

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      setError('Нэрээ бичнэ үү.')
      setThanks('')
      return
    }
    const entry = {
      id: Date.now(),
      name: trimmed,
      message: message.trim(),
      cups: selected.cups,
      price: selected.price,
      date: new Date().toISOString(),
    }
    setSupporters((prev) => [entry, ...prev])
    setThanks(`Баярлалаа, ${trimmed}! ${selected.cups} аяга кофе маань ирлээ ☕💛`)
    setError('')
    setName('')
    setMessage('')
  }

  return (
    <section id="coffee" className="section coffee">
      <div className="page-container">
        <h2>Надад кофе аваад өгөөч ☕</h2>
        <p className="lead">
          Миний сайт танд таалагдсан бол кофе “авч өгөөд” нэг сайхан үг үлдээгээрэй.
        </p>

        <p className="total" aria-live="polite">
          ☕ {totalCups} кофе · {fmt(totalAmount)}
        </p>

        <div className="coffee-grid">
          <form className="coffee-form" onSubmit={handleSubmit} noValidate>
            <fieldset className="sizes">
              <legend>Кофены хэмжээ сонгох</legend>
              <div className="size-buttons">
                {coffeeOptions.map((opt) => {
                  const active = opt.cups === selected.cups
                  return (
                    <button
                      type="button"
                      key={opt.cups}
                      className={'size-btn' + (active ? ' active' : '')}
                      aria-pressed={active}
                      onClick={() => setSelected(opt)}
                    >
                      <span className="cups" aria-hidden="true">{'☕'.repeat(opt.cups)}</span>
                      <span>{opt.cups} кофе</span>
                      <span className="price">{fmt(opt.price)}</span>
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <label htmlFor="donor-name">Таны нэр *</label>
            <input
              id="donor-name"
              type="text"
              value={name}
              maxLength={40}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={error ? 'true' : 'false'}
              aria-describedby={error ? 'name-error' : undefined}
              placeholder="Жишээ нь: Болд"
            />
            {error && (
              <p id="name-error" className="error" role="alert">
                {error}
              </p>
            )}

            <label htmlFor="donor-message">Мессеж</label>
            <textarea
              id="donor-message"
              rows="3"
              maxLength={200}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Амжилт хүсье!"
            />

            <button type="submit" className="submit-btn">
              Хандивлах · {fmt(selected.price)}
            </button>

            {thanks && (
              <p className="thanks" role="status">
                {thanks}
              </p>
            )}
          </form>

          <div className="board">
            <h3>Дэмжигчдийн самбар</h3>
            {supporters.length === 0 ? (
              <p className="empty">Одоогоор дэмжигч алга. Анхных нь та болоорой! 🙌</p>
            ) : (
              <ul className="supporter-list">
                {supporters.map((s) => (
                  // React JSX-д {s.name} нь textContent шиг escape хийгдэнэ — innerHTML ашиглахгүй
                  <li key={s.id} className="supporter">
                    <div className="supporter-top">
                      <strong>{s.name}</strong>
                      <span>
                        {'☕'.repeat(s.cups)} {fmt(s.price)}
                      </span>
                    </div>
                    {s.message && <p>{s.message}</p>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
