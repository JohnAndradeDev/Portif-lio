# Portfólio | Johnatan Andrade

Site de portfólio feito com **React + Vite**.

## Rodando

```bash
npm install
npm run dev       # desenvolvimento (http://localhost:5173)
npm run build     # gera a pasta dist/ para publicar
npm run preview   # testa o build localmente
```

## Estrutura

```
├─ index.html              # entrada do Vite (meta tags, fontes)
├─ vite.config.js
├─ public/                 # arquivos servidos como estão
│  ├─ favicon.svg
│  ├─ Curriculo_Johnatan_2026.pdf
│  └─ images/              # fotos e imagens dos projetos (.webp)
└─ src/
   ├─ main.jsx             # ponto de entrada do React
   ├─ App.jsx              # monta as seções
   ├─ components/          # Header, About, Skills, Projects, ProjectCard, Footer, GithubIcon
   ├─ data/                # conteúdo editável: skills.js, projects.js, contacts.js
   ├─ styles/              # global.css + um CSS por seção
   └─ utils/assetUrl.js    # caminho dos arquivos de /public
```

## Como editar

- **Novo projeto:** adicione um objeto em `src/data/projects.js` e coloque a imagem em `public/images/`.
- **Habilidades:** `src/data/skills.js`.
- **Links de contato e menu:** `src/data/contacts.js`.
- **Imagem do Nexus:** salve como `public/images/nexus.webp` (enquanto não existir, o card aparece sem imagem).
