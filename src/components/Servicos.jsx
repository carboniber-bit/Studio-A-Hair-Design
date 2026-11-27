import { SERVICOS, whats } from '../data.js'

export default function Servicos() {
  return (
    <section id="servicos" className="py-20 sm:py-28">
      <div className="container-site grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2>O que fazemos pelo seu cabelo</h2>
          <p className="mt-5 max-w-md text-cinza">Valores e horários disponíveis são combinados direto pelo WhatsApp.</p>
        </div>
        <ul className="divide-y divide-grafite/15 border-y border-grafite/15">
          {SERVICOS.map((s) => (
            <li key={s.nome} className="flex gap-4 py-6 sm:gap-7">
              <img src={`/img/${s.foto}.webp`} alt={s.alt} loading="lazy" width="144" height="144" className="size-24 shrink-0 rounded-full object-cover sm:size-36" />
              <div className="self-center">
                <h3 className="text-2xl sm:text-3xl">{s.nome}</h3>
                <p className="mt-1 text-cinza">{s.texto}</p>
                <a href={whats(`Olá! Gostaria de saber sobre ${s.nome.toLowerCase()} no Studio A.`)} target="_blank" rel="noreferrer"
                  className="inline-block py-3 font-semibold text-magenta underline underline-offset-4 hover:text-magenta-escuro">
                  Consultar<span className="sr-only"> sobre {s.nome}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
