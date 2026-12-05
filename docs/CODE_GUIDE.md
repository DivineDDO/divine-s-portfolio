# Portfolio code guide

This guide is written to explain the structure and decisions behind the portfolio in plain English. It is a learning document, not just a list of technologies.

## Project overview

This portfolio is built with Next.js, React and JavaScript. React creates reusable interface components, Next.js provides the application structure and routing, Tailwind CSS handles most of the visual styling, and Framer Motion provides interactive animation.

The main design goal is to keep the website modular: each section has its own component, while shared features such as navigation, animation helpers and music playback live in reusable components.

## Technology map

| Technology | Role in this project |
| --- | --- |
| HTML | The browser language that describes the structure of a page. JSX is written inside JavaScript and is converted into the elements the browser displays. |
| CSS | Controls the visual appearance: layout, colour, spacing, typography and animation. |
| JavaScript | The programming language used for the website's logic and interactions. |
| JSX | A syntax extension that lets React components describe their interface using HTML-like tags inside JavaScript. |
| React | Builds the interface from components and updates it when state changes. |
| Next.js | A React framework that supplies the application structure, root layout, build process and image optimisation. |
| Tailwind CSS | A utility-first CSS framework. Classes such as \`px-6\`, \`rounded-2xl\` and \`text-cream\` apply styling without writing a separate CSS rule for every element. |
| Framer Motion | An animation library used for scroll effects, hover transitions and animated interface elements. |
| CSS Modules | Component-scoped CSS. For example, \`VinylRecord.module.css\` styles the vinyl without leaking its class names into unrelated components. |

This project uses JavaScript, not TypeScript. The \`.jsx\` extension means the file contains JavaScript with JSX markup.

## Folder structure

- \`app/layout.js\`: the root layout. It loads fonts, sets page metadata and wraps the application in the shared music provider.
- \`app/page.js\`: the homepage composition. It determines which sections appear and in what order.
- \`app/globals.css\`: global styles, colour tokens and shared visual rules.
- \`app/data.js\`: data for the Blender gallery.
- \`components/Hero.jsx\`: the opening screen. Its visual design and background are intentionally preserved.
- \`components/Navbar.jsx\`: the fixed navigation and active-section behaviour.
- \`components/Parallax.jsx\`: reusable scroll-linked effects.
- \`components/ScrollReveal.jsx\`: reusable reveal and section scroll animations.
- \`components/sections/\`: the individual Projects, Process, CAD, Music and Contact sections.
- \`components/music/MusicProvider.jsx\`: shared music state and browser audio playback.
- \`components/music/VinylRecord.jsx\`: the visual record. It reads the selected artwork and playback state from the provider.
- \`components/MusicWidget.jsx\`: the small floating player and playlist interface.
- \`library/musicLibrary.js\`: the list of available tracks and their artwork/audio file paths.
- \`public/\`: static images and audio files served by the website.
- \`docs/CODE_GUIDE.md\`: this guide.

## Core React concepts

### Components

A component is a reusable part of the interface. For example, \`MusicSection\` contains the large music display, while \`VinylRecord\` is responsible only for drawing the record.

Keeping components small makes them easier to test, understand and change. If the vinyl styling needs work, I can edit \`VinylRecord.jsx\` and its CSS module without rewriting the entire homepage.

### Props

Props are values passed from a parent component to a child component. They allow a reusable component to display different content.

For example, \`SectionHeading\` accepts \`number\`, \`title\` and \`light\` props. The Projects section can use the same heading component as the Music section while passing different text and colours.

### State

State is information React remembers between renders. When state changes, React renders the relevant interface again.

The music provider stores values such as \`activeTrackId\` and \`isPlaying\`. When a new track is selected, React updates the current track and the vinyl artwork changes to match it.

### Hooks

Hooks are React functions that let components use features such as state, references and side effects.

- \`useState\`: stores a value that can change, such as whether a playlist is open.
- \`useEffect\`: runs side effects, such as attaching browser audio events or reading saved settings from local storage.
- \`useRef\`: stores a reference that can persist between renders without causing a render when it changes. The audio element is stored in a ref.
- \`useContext\`: reads shared data from a React context.
- \`useMemo\`: avoids recreating a derived value unless its dependencies change.
- \`useCallback\`: keeps a function reference stable between renders when its dependencies have not changed.

### Events

An event is something that happens in the browser, such as a button click or an audio track ending. Event handlers are functions that respond to those events.

For example, the Play button calls \`togglePlayback\`. That function tells the browser's audio element to play or pause.

## How the shared music player works

The music system uses React Context to avoid building two separate audio players.

1. \`MusicProvider\` is mounted once in \`app/layout.js\`, around both the page and the floating widget.
2. The provider creates one browser \`Audio\` object and keeps it in a ref.
3. \`library/musicLibrary.js\` supplies the track title, artist, audio path, artwork path and collection.
4. The provider stores the selected track and whether audio is playing.
5. \`MusicWidget\` calls \`useMusic()\` to read the selected track and trigger playback.
6. \`MusicSection\` also calls \`useMusic()\`, so its controls operate the same audio element.
7. \`VinylRecord\` reads the same state. Its album artwork comes from the selected track, and its CSS animation runs while playback is active.

The record does not play audio itself. It is a visual component that reflects the state of the audio player. This separation keeps the interface and playback logic independent.

The browser may block autoplay until a visitor interacts with the page. The player therefore handles a rejected play request and can prompt the visitor to press Play.

The selected track is saved in local storage. Local storage is a small browser storage area that keeps a value between visits on the same browser. The site remembers the selected track, not the playback position.

## How the vinyl animation works

The CSS class \`spinning\` applies the \`recordSpin\` keyframe animation. The animation rotates the record from zero to 360 degrees and repeats continuously.

React adds this class only when \`isPlaying\` is true. When the audio pauses, the class is removed and the record stops.

The artwork is a Next.js Image component positioned inside the centre label. When the selected track changes, React updates the image source.

The CSS also checks \`prefers-reduced-motion\`. This is a browser/device accessibility preference that asks websites to reduce non-essential motion.

## How the page is assembled

\`app/page.js\` imports the section components and places them in order:

1. Hero
2. About
3. Projects
4. Process
5. CAD and Digital Making
6. Music
7. Contact

This is called composition: building a larger interface by arranging smaller components.

The Hero is kept as its own component so that changes to the rest of the page do not accidentally alter the opening screen.

## Styling approach

Tailwind utility classes are used for most layout and design decisions. For example:

- \`flex\` creates a flexbox layout.
- \`grid\` creates a CSS grid layout.
- \`gap-8\` adds spacing between layout children.
- \`md:grid-cols-2\` applies a two-column grid at the medium breakpoint and above.
- \`rounded-2xl\` rounds the corners.
- \`text-cream\` uses a custom colour token defined in \`app/globals.css\`.

The custom colour tokens live in \`app/globals.css\`. Keeping the palette in one place means the site's colours can be adjusted consistently.

CSS Modules are used where a component needs more specific styles, such as the detailed vinyl record.

## Animation approach

Framer Motion is used for scroll-based movement, parallax effects, reveal animations and hover transitions. CSS keyframes are used for the continuous vinyl rotation.

These tools solve different problems:
- Framer Motion is useful when animation needs to respond to React state, scroll position or user interaction.
- CSS keyframes are useful for a self-contained repeating animation such as a spinning record.

## Email form

The contact form uses EmailJS to send a form submission without requiring a custom email server. The browser-side EmailJS public key is intended to be visible in client-side code; it is not a password. The EmailJS account should still be configured with allowed domains, appropriate templates and anti-abuse controls.

## How to make common changes

### Add a music track

1. Put the audio file in the correct folder under \`public/music/\`.
2. Put its cover artwork under \`public/music/cover/\`.
3. Add a new object to \`MUSIC_TRACKS\` in \`library/musicLibrary.js\`.
4. Give the track a unique \`id\`, title, artist, collection, audio path and cover path.

### Add a CAD project

1. Add the render image to \`public/images/blender/\`.
2. Add a new object to \`blenderProjects\` in \`app/data.js\`.
3. Give it a unique id, title, description and thumbnail path.

### Change the colour palette

Edit the colour variables inside the \`@theme\` block in \`app/globals.css\`. Use the existing Tailwind colour names in components so the palette stays consistent.

### Change the vinyl speed

Edit the \`1.8s\` duration in \`components/music/VinylRecord.module.css\`. A shorter duration makes the record rotate faster; a longer duration makes it rotate more slowly.

## Build and quality checks

Run these commands from the project folder:

- \`npm run lint\`: checks the JavaScript/JSX files for common code and style issues.
- \`npm run build\`: creates a production build and catches many compile-time and configuration errors.
- \`npm run dev\`: starts the local development server so the website can be tested in a browser.

Check the site at desktop and mobile widths. Test the music player by selecting a track, pausing, resuming, changing tracks, minimising the floating player and refreshing the page.

## Interview explanation

A concise way to explain the architecture:

"I built the portfolio with Next.js and React. I split the page into reusable components so each section can be developed independently. The music player uses React Context to share a single audio state between the floating player and the main music section. The vinyl record is a visual component that responds to that shared playback state, while CSS keyframes handle the rotation. I used Framer Motion for scroll and interaction animations, Tailwind for the main styling system, and CSS Modules for the record-specific styling."

Only use this explanation once you can explain each part in your own words. The purpose of this guide is to help you get there.
