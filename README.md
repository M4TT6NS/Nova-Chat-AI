# NovaChat AI

A responsive AI chat website starter with:
- Chat interface and multiple saved conversations (stored in this browser's local storage)
- AI chat through an OpenAI-compatible Responses API
- Image generation through the Images API
- Code-focused prompt mode with syntax-highlight-style code panels
- A built-in procedural sound-effect studio (Web Audio API) that creates downloadable WAV sounds from descriptions
- Dark interface, responsive sidebar, rename/delete chats

## Requirements
- Node.js 18 or newer
- An API key for the AI chat and image generation features

## Run it
1. Extract the ZIP.
2. Open the project folder in a terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Put your API key in `.env` as `OPENAI_API_KEY=...`.
6. Run `npm start`.
7. Open `http://localhost:3000`.

Keep `.env` private. The API key stays on the server and is not sent to the browser.

## Notes
- Chat history is saved in the browser that created it. It is not synced between devices.
- Chat and image generation use your configured provider account and are subject to its model access, usage limits, policies, and billing.
- The sound studio is a local procedural synthesizer, not a generative audio model. It turns descriptive keywords into synthesized tones/noise and exports a WAV file.
- To use another OpenAI-compatible provider, set `OPENAI_BASE_URL` in `.env`. Model availability and image endpoint compatibility vary by provider.
