// "Миний аялал" timeline энэ массиваас map()-аар үүснэ (HTML-д гараар бичихгүй).
// ⚠️ Анужин: текстийг өөрийн үгээр засаарай.
export const journey = [
  {
    step: 1,
    title: 'HTML ба CSS',
    learned:
      'Бүгдийг div-ээр хийдэг байснаа больж header, main, section, footer-оор хуудсаа утга учиртай хуваадаг боллоо. Мөн эхлээд утсанд 1 баганаар зохиогоод, том дэлгэцэд Grid-ээр багана нэмдэг болсон.',
    code: `.cards { display: grid; gap: 1rem; }
@media (min-width: 768px) {
  .cards { grid-template-columns: repeat(2, 1fr); }
}`,
  },
  {
    step: 2,
    title: 'JavaScript',
    learned:
      'Товч дарахад юу болохыг addEventListener-ээр удирддаг, хэрэглэгчийн бичсэн текстийг innerHTML биш textContent-оор харуулах ёстойг ойлгосон.',
    code: `btn.addEventListener('click', () => {
  msg.textContent = 'Баярлалаа!';
});`,
  },
  {
    step: 3,
    title: 'React',
    learned:
      'Хуудсыг жижиг компонентуудад хувааж, өөрчлөгддөг өгөгдлийг useState-д хадгалдаг болсон. State өөрчлөгдөхөд дэлгэц өөрөө шинэчлэгддэг нь гайхалтай санагдсан.',
    code: `const [count, setCount] = useState(0);
<button onClick={() => setCount(count + 1)}>
  ☕ {count}
</button>`,
  },
  {
    step: 5,
    title: 'API ба өгөгдөл',
    learned:
      'fetch-ээр серверээс өгөгдөл авч, JSON-оос объект болгон ашигладаг. localStorage зөвхөн текст хадгалдаг тул JSON.stringify / JSON.parse хэрэгтэйг сурсан.',
    code: `localStorage.setItem('list', JSON.stringify(list));
const saved = JSON.parse(localStorage.getItem('list')) ?? [];`,
  },
  {
    step: 6,
    title: 'Өгөгдлийн сан ба SQL',
    learned:
      'Өгөгдлийг хүснэгтэд мөр, баганаар хадгалж, SELECT-ээр шүүж авдаг. Supabase дээр хүснэгт үүсгээд шууд React-аас уншиж болдгийг туршсан.',
    code: `SELECT name, cups
FROM supporters
ORDER BY created_at DESC;`,
  },
  {
    step: 9,
    title: 'Deploy ба production',
    learned:
      'Кодоо GitHub руу push хийхэд Vercel автоматаар build хийгээд шинэ хувилбарыг нийтэлдэг. Нууц түлхүүрийг кодонд биш, environment variable-д хадгалах ёстой.',
    code: `git add .
git commit -m "coffee section"
git push origin main`,
  },
  {
    step: 11,
    title: 'Хүртээмж',
    learned:
      'Зураг бүрт alt, input бүрт label өгөх нь дэлгэц уншигч ашигладаг хүмүүст чухал. Товч сонгогдсон эсэхийг aria-pressed-ээр хэлж өгч болдгийг сурсан.',
    code: `<label htmlFor="name">Нэр</label>
<input id="name" />
<img src="me.png" alt="Анужингийн зураг" />`,
  },
]

export const nextSteps = [
  { icon: '01', title: 'TypeScript сурах', text: 'React төслүүддээ төрлийн шалгалт нэмж, алдааг эрт барьдаг болох.' },
  { icon: '02', title: 'Supabase-тэй бүрэн app хийх', text: 'Нэвтрэлт, өгөгдлийн сантай бодит хэрэглэгчидтэй жижиг app бүтээх.' },
  { icon: '03', title: 'Portfolio-гоо сайжруулах', text: 'Хийсэн бүх төслөө нэг дор цуглуулж, дизайн болон хурдыг нь сайжруулах.' },
]

export const coffeeOptions = [
  { cups: 1, price: 5000 },
  { cups: 2, price: 10000 },
  { cups: 4, price: 20000 },
]
