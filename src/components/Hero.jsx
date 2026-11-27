import { SALAO, NOTA, whats } from '../data.js'
import useAberto from '../useAberto.js'
import { IconeWhats, Estrelas } from './Icones.jsx'

export default function Hero() {
  const aberto = useAberto()
  return (
    <section id="topo" className="escuro overflow-hidden bg-grafite text-white">
      <div className="container-site grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
        <div>
          <h1 className="text-[clamp(3rem,8.5vw,6.25rem)] leading-[0.95]">Onde a magia acontece</h1>
          <p className="mt-6 max-w-lg text-lg text-white/80">
            Corte, cor e cuidado com os fios no salão da Cida Ferreira, na Bela Vista, em Osasco. Cada cliente é recebida com carinho, respeito e dedicação.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={whats()} target="_blank" rel="noreferrer" className="btn-magenta"><IconeWhats /> Agendar pelo WhatsApp</a>
            <a href="#galeria" className="btn-linha">Ver trabalhos</a>
          </div>
          <a href="#avaliacoes" className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 py-2">
            <Estrelas /> <span><strong>{NOTA.media}</strong> no Google, em {NOTA.total} avaliações</span>
          </a>
        </div>
        {/* Duas transformações reais; o arco repete a curva do “A” sem redesenhar o logo. */}
        <div className="mx-auto grid w-full max-w-lg grid-cols-2 items-start gap-3 sm:gap-4">
          <img src="/img/liso-castanho-longo.webp" alt="Cabelo castanho iluminado, longo e liso, feito no Studio A" width="641" height="795" fetchPriority="high"
            className="aspect-[3/5] w-full rounded-t-full object-cover" />
          <img src="/img/loiro-platinado-ondas.webp" alt="Cabelo loiro em camadas com ondas, feito no Studio A" width="846" height="847"
            className="mt-12 aspect-[3/5] w-full rounded-b-full object-cover" />
        </div>
      </div>
      <div className="bg-magenta">
        <dl className="container-site grid gap-4 py-5 sm:grid-cols-3">
          <div><dt className="font-bold">{aberto ? 'Aberto agora' : 'Fechado agora'}</dt><dd>{SALAO.horario}</dd></div>
          <div><dt className="font-bold">Endereço</dt><dd><a className="underline underline-offset-4" href={SALAO.mapa} target="_blank" rel="noreferrer">{SALAO.endereco}, Bela Vista</a></dd></div>
          <div><dt className="font-bold">WhatsApp</dt><dd><a className="underline underline-offset-4" href={whats()} target="_blank" rel="noreferrer">{SALAO.telefone}</a></dd></div>
        </dl>
      </div>
    </section>
  )
}
