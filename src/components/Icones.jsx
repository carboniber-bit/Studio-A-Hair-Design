const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export const IconeWhats = ({ className = 'size-5' }) => (
  <svg {...base} className={className}><path d="M3 21l1.7-5A9 9 0 1 1 8 19.3L3 21Z" /><path d="M9 9c0 3.300 2.700 6 6 6l1-1.500-2-1-1 1c-1.200-.500-2-1.300-2.500-2.500l1-1-1-2L9 9Z" /></svg>
)
export const IconeMenu = ({ aberto }) => (
  <svg {...base} className="size-6"><path d={aberto ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} /></svg>
)
export const IconeSeta = ({ esquerda }) => (
  <svg {...base} className="size-6"><path d={esquerda ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} /></svg>
)
export const Estrelas = () => (
  <span role="img" aria-label="5 de 5 estrelas" className="inline-flex gap-0.5 text-[#e8a317]">
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true"><path d="M12 2.500l2.900 6 6.600.900-4.800 4.600 1.200 6.500-5.900-3.100-5.900 3.100 1.200-6.500L2.500 9.400l6.600-.900L12 2.500Z" /></svg>
    ))}
  </span>
)
