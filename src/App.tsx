
import { useState } from 'react'
import mojeZdjecie from './assets/zdjecie.jpeg'

function App() {
  const [showImage, setShowImage] = useState(false)
  const [visibleAdvantages, setVisibleAdvantages] = useState<boolean[]>([false, false, false])
  const hobby = 'Lubię szkicować, chodzić na długie spacery, oglądać filmy.'
  const zaletyArr = ['Uczciwość', 'Sumienność', 'Kreatywność', 'Umiejętność pracy w zespole', 'Dobra organizacja czasu']
  const skills = 'HTML; CSS; JavaScript; początki Reacta, TypeScriptu i Gita; C++'

  const toggleAdvantage = (index: number) => {
    setVisibleAdvantages(prev => prev.map((visible, i) => i === index ? !visible : visible))
  }

  return (
    <div className="min-h-screen bg-purple-100 text-slate-900">
      <header className="bg-purple-300 text-purple-900 font-semibold text-3xl tracking-wide lowercase shadow-xl shadow-purple-200 px-6 py-6">
        Portfolio
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-6 lg:flex-row">
        <section className="flex-shrink-0 rounded-[32px] bg-white/80 p-6 shadow-xl shadow-purple-200 backdrop-blur-md lg:w-[360px]">
          <div
            className="mb-6 h-[260px] cursor-pointer overflow-hidden rounded-[30px] bg-gradient-to-br from-purple-200 to-purple-100 text-purple-900 transition hover:-translate-y-1"
            onClick={() => setShowImage(true)}
          >
            {showImage ? (
              <img
                className="h-full w-full object-cover"
                src={mojeZdjecie}
                alt="Twoje zdjęcie"
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center text-center text-sm font-semibold uppercase tracking-[0.25em] text-purple-800">
                Kliknij, aby wyświetlić zdjęcie
              </span>
            )}
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-purple-900">Karolina Czarnecka</h2>
            <div className="text-purple-700">Wiek: 17</div>
          </div>
        </section>

        <section className="rounded-[32px] bg-white/80 p-6 shadow-xl shadow-purple-200 backdrop-blur-md lg:w-[800px] lg:h-[500px]">
          <div className="space-y-6">
            <div className="flex flex-col gap-3">
              <button
                className="rounded-2xl bg-purple-700 px-5 py-3 text-white transition hover:bg-purple-800"
                onClick={() => toggleAdvantage(0)}
              >
                Pokaż hobby
              </button>
              {visibleAdvantages[0] && (
                <div className="rounded-2xl border border-purple-200 bg-purple-50 p-4 text-purple-800 shadow-sm text-xs">
                  {hobby}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <button
                className="rounded-2xl bg-purple-700 px-5 py-3 text-white transition hover:bg-purple-800"
                onClick={() => toggleAdvantage(1)}
              >
                Pokaż zalety
              </button>
              {visibleAdvantages[1] && (
                <div className="rounded-2xl border border-purple-200 bg-purple-50 p-4 text-purple-800 shadow-sm text-xs">
                  <ul className="list-disc space-y-2 pl-5">
                    {zaletyArr.map((z, i) => (
                      <li key={i}>{z}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <button
                className="rounded-2xl bg-purple-700 px-5 py-3 text-white transition hover:bg-purple-800"
                onClick={() => toggleAdvantage(2)}
              >
                Pokaż umiejętności
              </button>
              {visibleAdvantages[2] && (
                <div className="rounded-2xl border border-purple-200 bg-purple-50 p-4 text-purple-800 shadow-sm text-xs">
                  {skills}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-wrap gap-4 bg-purple-300 px-6 py-5 text-sm text-purple-800 shadow-inner shadow-purple-100">
        <div>Email: <a className="text-purple-900 underline" href="mailto:karolinaczarnecka1671@gmail.com">karolinaczarnecka1671@gmail.com</a></div>
        <div>GitHub: <a className="text-purple-900 underline" href="https://github.com/karolinaczarnecka1671-glitch" target="_blank" rel="noreferrer">github.com/karolinaczarnecka1671-glitch</a></div>
        <div>Telefon: +48 123 456 789</div>
      </footer>
    </div>
  )
}

export default App
