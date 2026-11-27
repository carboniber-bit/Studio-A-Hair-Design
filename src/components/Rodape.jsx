import { MENU, SALAO, whats } from '../data.js'
import { IconeWhats } from './Icones.jsx'

export default function Rodape() {
  const link = 'inline-block py-2 hover:text-rosa'
  return (
    <footer className="escuro bg-grafite text-white">
      <div className="container-site py-20 text-center">
        <h2>Seja muito bem-vinda</h2>
        <p className="mx-auto mt-4 max-w-md text-white/80">Será um prazer cuidar de você. Escolha o serviço, chame no WhatsApp e confirme o seu horário.</p>
        <a href={whats()} target="_blank" rel="noreferrer" className="btn-magenta mt-8"><IconeWhats /> Agendar pelo WhatsApp</a>
      </div>
      <div className="container-site grid gap-8 border-t border-white/15 py-10 sm:grid-cols-3">
        <div>
          <img src="/img/logo.webp" alt="Studio A Hair Design" loading="lazy" width="112" height="109" className="w-28 rounded-xl" />
        </div>
        <nav aria-label="Rodapé" className="flex flex-col items-start">
          {MENU.map(([id, nome]) => <a key={id} href={`#${id}`} className={link}>{nome}</a>)}
        </nav>
        <address className="flex flex-col items-start not-italic">
          <span>{SALAO.endereco}<br />{SALAO.bairro}</span>
          <a href={SALAO.telefoneLink} className={link}>{SALAO.telefone}</a>
          <a href={SALAO.instagram} target="_blank" rel="noreferrer" className={link}>@studioahairdesign</a>
        </address>
      </div>
      <p className="container-site pb-24 text-sm text-white/65">© {new Date().getFullYear()} Studio A Hair Design</p>
    </footer>
  )
}
