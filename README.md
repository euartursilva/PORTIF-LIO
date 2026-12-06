# Portfólio · Artur Silva Araújo

Site de página única, escuro e minimalista com degradê azul/roxo neon.
Publicado em [euartursilva.github.io/PORTIF-LIO](https://euartursilva.github.io/PORTIF-LIO/).

## Stack e de onde vem cada parte

| Seção | Biblioteca / referência | Arquivo |
| --- | --- | --- |
| Hero | Layout no estilo **Watermelon UI**; nome letra por letra e fundo de partículas com **anime.js** | `src/components/Hero.jsx`, `HeroBackground.jsx` |
| Sobre mim | **Motion Primitives** (Text Effect e In View) | `src/components/About.jsx`, `motion-primitives/` |
| Projetos | Cards no estilo **Coconut UI**; entrada em sequência com **anime.js** | `src/components/Projects.jsx`, `ProjectCard.jsx` |
| Habilidades | Gráfico de barras neon com tooltip no estilo **Bklit UI** | `src/components/SkillsChart.jsx` |
| Contato | Botões no estilo **Coconut UI** + Magnetic e Glow Effect da **Motion Primitives** | `src/components/Contact.jsx` |
| Diálogo "Fale comigo" | Motion (`AnimatePresence`, `layoutId`, mola) + envio pelo FormSubmit | `src/components/ContactDialog.jsx` |

Motion Primitives, Coconut UI, Watermelon UI e Bklit UI são bibliotecas de componentes para copiar e colar.
Os componentes daqui foram adaptados a partir delas e usam os pacotes `motion` e `animejs`.

React 19 · Vite · Tailwind CSS 4 · anime.js 4 · Motion 12 · react-icons (Lucide)

## Rodar localmente

Precisa do Node.js 20 ou mais novo.

```bash
npm install      # instala as dependências
npm run dev      # abre em http://localhost:5173
npm run build    # gera a versão final em dist/
npm run preview  # testa a build localmente
```

## Editar o conteúdo

Textos, projetos, links e foto ficam em `src/data/profile.js`.

- **Foto:** `public/foto.webp`
- **Screenshots dos projetos:** salve em `public/projects/` e preencha `image` no projeto (ex. `"./projects/radar-local.webp"`). Sem imagem, o card mostra um placeholder gerado.
- **Gráfico de habilidades:** é calculado sozinho a partir das `tags` de cada projeto.

## Publicação

Cada push na `main` roda `.github/workflows/deploy-pages.yml`, que instala, faz o build e publica `dist/` no GitHub Pages.

## Acessibilidade

Navegação por teclado com foco visível, link "pular para o conteúdo", diálogo com `aria-modal` e fechamento por Esc.
Quem ativa "reduzir movimento" no sistema vê o site sem animações (CSS, Motion e anime.js).
