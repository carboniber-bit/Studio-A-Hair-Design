import { SALAO, whats } from '../data.js'

export default function Local() {
  return (
    <section id="local" className="bg-nevoa py-20 sm:py-28">
      <div className="container-site grid gap-10 lg:grid-cols-2">
        <div>
          <h2>Como chegar</h2>
          <p className="mt-4 text-cinza">Procure a fachada escura com o nosso letreiro.</p>
          <img src="/img/fachada.webp" alt="Fachada do Studio A Hair Design na Av. Santo Antônio, 2155" loading="lazy" width="642" height="543" className="mt-6 w-full rounded-xl" />
        </div>
        <div className="flex flex-col">
          <dl className="space-y-5">
            <div><dt className="font-bold">Endereço</dt><dd>{SALAO.endereco}<br />{SALAO.bairro}</dd></div>
            <div><dt className="font-bold">Horário</dt><dd>{SALAO.horario}<br />Domingo e segunda: fechado</dd></div>
            <div><dt className="font-bold">Telefone e WhatsApp</dt><dd><a href={SALAO.telefoneLink} className="inline-block py-2 underline underline-offset-4">{SALAO.telefone}</a></dd></div>
            <div><dt className="font-bold">Pagamento</dt><dd>Cartão de crédito, débito e por aproximação</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={SALAO.mapa} target="_blank" rel="noreferrer" className="btn bg-grafite text-white hover:bg-black">Traçar rota</a>
            <a href={whats('Olá! Gostaria de consultar os horários disponíveis no Studio A.')} target="_blank" rel="noreferrer" className="btn-magenta">Consultar horários</a>
          </div>
          <iframe title="Mapa com a localização do Studio A" src={SALAO.mapaEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-8 min-h-72 w-full flex-1 rounded-xl border-0 bg-white" />
        </div>
      </div>
    </section>
  )
}
