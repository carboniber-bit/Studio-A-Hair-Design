import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Servicos from './components/Servicos.jsx'
import Galeria from './components/Galeria.jsx'
import Historia from './components/Historia.jsx'
import Avaliacoes from './components/Avaliacoes.jsx'
import Local from './components/Local.jsx'
import Rodape from './components/Rodape.jsx'
import { IconeWhats } from './components/Icones.jsx'
import { whats } from './data.js'

export default function App() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Servicos />
        <Galeria />
        <Historia />
        <Avaliacoes />
        <Local />
      </main>
      <Rodape />
      <a href={whats()} target="_blank" rel="noreferrer" aria-label="Agendar pelo WhatsApp"
        className="fixed bottom-4 right-4 z-30 grid size-14 place-items-center rounded-full bg-[#0f7a3d] text-white shadow-lg hover:bg-[#0b5f2f]">
        <IconeWhats className="size-7" />
      </a>
    </>
  )
}
