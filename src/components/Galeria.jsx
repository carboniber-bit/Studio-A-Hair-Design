import { useEffect, useRef, useState } from 'react'
import { FILTROS, TRABALHOS, SALAO } from '../data.js'
import { IconeSeta, IconeMenu } from './Icones.jsx'

export default function Galeria() {
  const [filtro, setFiltro] = useState('Todos')
  const [indice, setIndice] = useState(null)
  const modal = useRef(null)
  const lista = filtro === 'Todos' ? TRABALHOS : TRABALHOS.filter((t) => t.tags.includes(filtro))
  const atual = indice === null ? null : lista[indice]
  const mover = (passo) => setIndice((i) => (i + passo + lista.length) % lista.length)

  useEffect(() => {
    if (indice !== null && !modal.current.open) modal.current.showModal()
  }, [indice])

  return (
    <section id="galeria" className="bg-nevoa py-20 sm:py-28">
      <div className="container-site">
        <h2>Trabalhos feitos aqui</h2>
        <p className="mt-4 max-w-xl text-cinza">Fotos reais de clientes atendidas no Studio A. Toque em uma foto para ampliar.</p>
        <div role="group" aria-label="Filtrar fotos" className="mt-8 flex flex-wrap gap-2">
          {FILTROS.map((f) => (
            <button key={f} type="button" aria-pressed={filtro === f} onClick={() => setFiltro(f)}
              className="min-h-11 rounded-full border-2 border-grafite/20 px-5 font-semibold transition-colors hover:border-grafite aria-pressed:border-grafite aria-pressed:bg-grafite aria-pressed:text-white">
              {f}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">{lista.length} fotos</p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {lista.map((t, i) => (
            <li key={t.foto}>
              <button type="button" onClick={() => setIndice(i)} className="block w-full cursor-zoom-in text-left">
                <img src={`/img/${t.foto}.webp`} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-xl object-cover" />
                <span className="mt-2 block text-sm font-medium leading-snug">{t.titulo}</span>
              </button>
            </li>
          ))}
        </ul>
        <a href={SALAO.instagram} target="_blank" rel="noreferrer" className="btn mt-10 border-2 border-grafite hover:bg-white">Ver mais no Instagram</a>
      </div>

      <dialog ref={modal} onClose={() => setIndice(null)} aria-label="Foto ampliada"
        onClick={(e) => e.target === modal.current && modal.current.close()}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') mover(1); if (e.key === 'ArrowLeft') mover(-1) }}
        className="escuro m-auto w-[min(94vw,34rem)] rounded-2xl bg-grafite p-3 text-white">
        {atual && (
          <figure>
            <div className="flex justify-end">
              <button type="button" autoFocus onClick={() => modal.current.close()} aria-label="Fechar" className="grid size-11 place-items-center"><IconeMenu aberto /></button>
            </div>
            <img src={`/img/${atual.foto}.webp`} alt={atual.titulo} className="max-h-[68dvh] w-full object-contain" />
            <figcaption className="mt-2 flex items-center justify-between gap-2">
              <button type="button" onClick={() => mover(-1)} aria-label="Foto anterior" className="grid size-11 shrink-0 place-items-center"><IconeSeta esquerda /></button>
              <span className="text-center">{atual.titulo}<span className="block text-sm text-white/70">{indice + 1} de {lista.length}</span></span>
              <button type="button" onClick={() => mover(1)} aria-label="Próxima foto" className="grid size-11 shrink-0 place-items-center"><IconeSeta /></button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  )
}
