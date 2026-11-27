import { AVALIACOES, NOTA, SALAO } from '../data.js'
import { Estrelas } from './Icones.jsx'

export default function Avaliacoes() {
  return (
    <section id="avaliacoes" className="py-20 sm:py-28">
      <div className="container-site">
        <h2>O que dizem as clientes</h2>
        <p className="mt-4 flex flex-wrap items-center gap-3"><Estrelas /> <span><strong>{NOTA.media}</strong> no Google, em {NOTA.total} avaliações</span></p>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {AVALIACOES.map((a) => (
            <li key={a.nome}>
              <figure className="border-t-4 border-magenta pt-6">
                <blockquote className="font-titulo text-2xl font-medium leading-snug">“{a.texto}”</blockquote>
                <figcaption className="mt-4 text-cinza">{a.nome}, avaliação no Google</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <a href={SALAO.mapa} target="_blank" rel="noreferrer" className="btn mt-12 border-2 border-grafite hover:bg-nevoa">Ver no Google Maps</a>
      </div>
    </section>
  )
}
