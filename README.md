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
The technology logos in the Tech Stack tab are selected SVGs from
[Tech Stack Icons](https://www.tech-stack-icons.com/), used under its MIT license.

## Groq chat assistant

Create a `.env.local` file in the project root and add your Groq API key:

```env
GROQ_API_KEY=your_groq_api_key
```

The local Vite API reads this key on the server; it is not exposed to the browser. Restart
`npm run dev` after adding or changing the key. Optionally set `GROQ_MODEL` to choose a
different chat-completions model; the default is `openai/gpt-oss-120b`.

For Vercel, configure `GROQ_API_KEY` in the project's server-side environment variables,
then redeploy. Upstash rate limiting is optional: set `UPSTASH_REDIS_REST_URL` and
`UPSTASH_REDIS_REST_TOKEN` to share limits across serverless instances. Without Upstash,
the function uses a bounded in-memory limit per instance. Optionally set `GROQ_MODEL` to
select another model.

The Vercel chat endpoint allows at most 5 requests per IP per minute, keeps at most 12
conversation messages, limits each message to 1,000 characters and the total history to
6,000 characters, and caps model output at 800 tokens. Invalid or non-user-ending requests
and likely instruction-override attempts are rejected before calling Groq. The in-memory
limit is not shared across instances; Upstash is recommended for consistent distributed
rate limiting.
