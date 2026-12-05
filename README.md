# Divine Obienu — Portfolio

A personal portfolio exploring design engineering, CAD, prototyping, creative work and music.

## Built with

- Next.js and React
- JavaScript and JSX
- Tailwind CSS
- Framer Motion
- CSS Modules
- EmailJS

## Getting started

Install dependencies:

\`\`\`bash
npm install
\`\`\`

Start the development server:

\`\`\`bash
npm run dev
\`\`\`

Open http://localhost:3000 in your browser.

Run the checks before committing:

\`\`\`bash
npm run lint
npm run build
\`\`\`

## Project documentation

See [docs/CODE_GUIDE.md](docs/CODE_GUIDE.md) for an explanation of the technologies, folder structure, React concepts, shared music system and common changes.

## Portfolio structure

The homepage is composed of individual section components. The opening Hero and About section are preserved, while Projects, Process, CAD, Music and Contact are separate modules.

The music player is managed by a shared React Context provider. The floating player and vinyl display use the same audio state.
