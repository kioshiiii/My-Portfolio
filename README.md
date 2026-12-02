# My Portfolio

```bash
npm install
npm run dev
```

Edit your content in `src/data/` (profile, stats, socials, projects).

## Styling

The interface uses Tailwind CSS utility classes in the React components. Shared colors
and fonts are configured in `tailwind.config.js`; the light and dark theme values are
defined in `src/styles/variables.css`. The theme toggle uses the Base UI Switch.

## Groq chat assistant

Create a `.env.local` file in the project root and add your Groq API key:

```env
GROQ_API_KEY=your_groq_api_key
```

The local Vite API reads this key on the server; it is not exposed to the browser. Restart
`npm run dev` after adding or changing the key. Optionally set `GROQ_MODEL` to choose a
different chat-completions model; the default is `openai/gpt-oss-120b`.

For deployment, configure `GROQ_API_KEY` (and optionally `GROQ_MODEL`) in your hosting
provider's server-side environment variables.

The chat endpoint accepts at most 12 conversation messages, limits each message to 1,000
characters, and rejects instruction-override or secret-disclosure attempts with a portfolio-focused response.
