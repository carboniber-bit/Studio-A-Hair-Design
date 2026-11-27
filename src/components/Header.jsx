import { useEffect, useRef, useState } from 'react'
import { MENU, whats } from '../data.js'
import { IconeMenu } from './Icones.jsx'

export default function Header() {
  const [aberto, setAberto] = useState(false)
  const botao = useRef(null)

  useEffect(() => {
    if (!aberto) return
    const esc = (e) => {
      if (e.key !== 'Escape') return
      setAberto(false)
      botao.current?.focus()
    }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [aberto])

  return (
    <header className="escuro sticky top-0 z-40 bg-grafite text-white">
      <div className="container-site flex h-18 items-center justify-between gap-4">
        <a href="#topo" className="flex items-center gap-3">
          <img src="/img/logo.webp" alt="" width="48" height="48" className="size-12 rounded-lg" />
          <span className="font-titulo text-xl font-bold leading-none">Studio A
            <span className="block font-sans text-sm font-medium text-white/75">Hair Design</span>
          </span>
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {MENU.map(([id, nome]) => <a key={id} href={`#${id}`} className="py-3 text-white/85 hover:text-rosa">{nome}</a>)}
          <a href={whats()} target="_blank" rel="noreferrer" className="btn-magenta">Agendar horário</a>
        </nav>
        <button ref={botao} type="button" className="grid size-12 place-items-center lg:hidden" aria-expanded={aberto}
          aria-controls="menu-mobile" aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} onClick={() => setAberto(!aberto)}>
          <IconeMenu aberto={aberto} />
        </button>
      </div>
      {aberto && (
        <nav id="menu-mobile" aria-label="Menu" className="container-site flex flex-col pb-5 lg:hidden">
          {MENU.map(([id, nome]) => <a key={id} href={`#${id}`} onClick={() => setAberto(false)} className="border-b border-white/15 py-3">{nome}</a>)}
          <a href={whats()} target="_blank" rel="noreferrer" className="btn-magenta mt-4">Agendar horário</a>
        </nav>
      )}
    </header>
  )
}
