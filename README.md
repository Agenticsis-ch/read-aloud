# Read Aloud

A browser text-to-speech tool that reads your text aloud and highlights each word as it is spoken.

**Live demo:** https://read-aloud-rouge-phi.vercel.app

## What it does

- Reads pasted or typed text aloud with the voices installed in your browser or operating system.
- Highlights the current word while it is spoken.
- Lets you choose the voice and the speed (0.5x to 3x), with play, pause and stop controls.
- Preselects a voice that matches your browser language, and remembers your speed setting.
- Copies the text to the clipboard.

## How it works and where your data goes

The app is a static front end. There is no server of ours, no database and no API key.

- Speech is produced by the browser's built-in Web Speech API (`speechSynthesis`). The app does not send your text to any service of its own.
- The voices come from your browser and operating system. Some browsers offer online voices, and for those the browser vendor's speech service may process the text. Local voices keep it on your device. The app cannot tell you which kind a voice is, so check your browser's documentation if this matters for your text.
- The text lives in memory in the open tab and is erased when you refresh or close it. The only value saved in `localStorage` is your speed setting (key `agenticsis_read_aloud_speed`).
- The page loads its fonts from Google Fonts, so Google sees an ordinary page request from your browser.
- The repository contains no analytics code.

## Run it locally

```bash
npm install
npm run dev      # development server
npm run build    # type-check and production build into dist/
npm run preview  # serve the production build
```

No environment variables are needed. Node.js 18 or newer is recommended.

## Stack

React 19, TypeScript, Vite, Tailwind CSS, lucide-react, Web Speech API.

## Limitations

- Voice quality, language coverage and speed handling depend entirely on your browser and operating system.
- Word highlighting relies on the browser sending word boundary events. Some voices do not send them, in which case the highlight does not move.
- Text is read as one block. Very long texts may stop early in some browsers, and the app does not split them.
- There is no file upload, audio export or PDF reading; the input is text you paste or type.
- There are no automated tests.

## Status

Stable free tool. Issues are welcome; there is no feature roadmap.

## License

The code in this repository is licensed under [Apache-2.0](LICENSE). You may use, copy and change it.

Built by Sofía Salazar Mora with Claude Code as pair programmer. A free tool by [Agenticsis](https://agenticsis.ch).
