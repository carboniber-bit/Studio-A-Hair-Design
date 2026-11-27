// Todos os dados do salão ficam aqui: edite este arquivo para atualizar o site.
const FONE = '5511989480648'

export const whats = (msg = 'Olá! Gostaria de agendar um horário no Studio A.') =>
  `https://wa.me/${FONE}?text=${encodeURIComponent(msg)}`

export const SALAO = {
  telefone: '(11) 98948-0648',
  telefoneLink: `tel:+${FONE}`,
  instagram: 'https://www.instagram.com/studioahairdesign/',
  endereco: 'Av. Santo Antônio, 2155',
  bairro: 'Bela Vista, Osasco - SP, 06018-080',
  horario: 'Terça a sábado, das 9h às 18h',
  mapa: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Studio A Hair Design, Av. Santo Antônio, 2155, Osasco'),
  mapaEmbed: 'https://maps.google.com/maps?q=' + encodeURIComponent('Av. Santo Antônio, 2155, Bela Vista, Osasco - SP') + '&z=16&hl=pt-BR&output=embed',
}

export const MENU = [
  ['servicos', 'Serviços'],
  ['galeria', 'Trabalhos'],
  ['cida', 'Nossa história'],
  ['avaliacoes', 'Avaliações'],
  ['local', 'Como chegar'],
]

// Confirmar a lista com a Cida antes de publicar.
export const SERVICOS = [
  { nome: 'Corte', texto: 'Curtos, bobs e longos em camadas, pensados para o seu estilo e a sua rotina.', foto: 'bob-loiro', alt: 'Corte bob loiro visto de costas' },
  { nome: 'Coloração', texto: 'Escolha da cor com conversa e cuidado, do tom natural ao loiro.', foto: 'loiro-medio-escovado', alt: 'Cabelo loiro de comprimento curto a médio com pontas viradas' },
  { nome: 'Mechas e iluminados', texto: 'Luz e movimento nos fios, do discreto ao loiro marcante.', foto: 'loiro-platinado-ondas', alt: 'Cabelo longo com mechas claras e pontas onduladas' },
  { nome: 'Progressiva', texto: 'Fios alinhados, com brilho e mais praticidade no dia a dia.', foto: 'liso-preto-longo', alt: 'Cabelo preto, longo e liso' },
]

export const FILTROS = ['Todos', 'Loiros e mechas', 'Curtos', 'Lisos']

export const TRABALHOS = [
  ['loiro-platinado-ondas', 'Loiro claro em camadas com ondas', ['Loiros e mechas']],
  ['liso-castanho-longo', 'Liso longo castanho iluminado', ['Lisos', 'Loiros e mechas']],
  ['curto-escuro-mechas', 'Curto escuro com mechas finas', ['Curtos']],
  ['mechas-camadas-longo', 'Mechas douradas em corte longo', ['Loiros e mechas']],
  ['bob-loiro', 'Bob loiro com acabamento reto', ['Curtos', 'Loiros e mechas']],
  ['liso-preto-longo', 'Liso longo em preto intenso', ['Lisos']],
  ['curto-grisalho', 'Corte curto em cabelo grisalho', ['Curtos']],
  ['loiro-medio-camadas', 'Loiro em camadas, comprimento médio', ['Loiros e mechas']],
  ['bob-iluminado', 'Bob com mechas claras', ['Curtos', 'Loiros e mechas']],
  ['loiro-camadas-curto', 'Loiro dourado com pontas viradas', ['Curtos', 'Loiros e mechas']],
  ['curto-castanho', 'Curto castanho em camadas', ['Curtos']],
  ['loiro-medio-escovado', 'Loiro escovado com volume', ['Loiros e mechas']],
].map(([foto, titulo, tags]) => ({ foto, titulo, tags }))

// Avaliações públicas do Google, copiadas em 27/11/2026.
export const NOTA = { media: '5,0', total: 38 }
export const AVALIACOES = [
  { nome: 'Fernanda Rezende', texto: 'A Cida é super atenciosa e cortou muito bem meu cabelo. Amei e certamente voltarei!' },
  { nome: 'Jaqueline Alvarenga', texto: 'Espaço maravilhoso, profissional excelente, atendimento rápido e de qualidade.' },
  { nome: 'Dominyque Novais', texto: 'Pintei e lavei meu cabelo hoje (01/03) depois de 3 dias com a progressiva no cabelo, ele está secando sozinho, já secou 95% e está ótimo, seu trabalho com a progressiva foi mil […]' },
]
