# Studio A Hair Design

Landing page do salão Studio A Hair Design (Bela Vista, Osasco - SP). React, Vite e Tailwind CSS.

```bash
npm install
npm run dev      # ambiente local
npm run build    # gera a pasta dist/
```

## Atualizar conteúdo
Telefone, endereço, serviços, galeria e avaliações ficam em `src/data.js`; as fotos, em `public/img/`.
O texto da fundadora está em `src/components/Historia.jsx`. Ao mudar horários, atualize também
`src/useAberto.js`, `src/components/Local.jsx` e os metadados de `index.html`.

## Publicar na Vercel
Importe o repositório; o preset Vite é detectado automaticamente.

## Antes de divulgar
- Confirmar a lista de serviços com a proprietária.
- Atualizar a nota e o total de avaliações (copiados do Google em 27/11/2026).
