# Austin4all

A phone-first web app that helps low-income Austin residents with limited English find free help in their own language. It covers the City of Austin, Travis County, the State of Texas, federal programs and nonprofits, and every card shows who runs the program. It launches in English, Spanish, Vietnamese, Simplified Chinese and Arabic (with right-to-left layout).

## Run it

Needs Node 18 or newer. There are no packages to install.

```bash
cd app
node server.js
```

Open http://localhost:3000.

- **Tavily:** uses `TAVILY_API_KEY` if set, otherwise your signed-in `tvly` CLI.
- **AI translation (optional):** set `ANTHROPIC_API_KEY` to turn on full AI mode. Users can then type in *any* language and get a written answer in that language, grounded in Tavily results. `CLAUDE_MODEL` overrides the model. Without a key, the app still works using pre-translated program cards and keyword matching in the 5 launch languages.

## Features

| Tab | What it does | Where Tavily fits |
|---|---|---|
| **Ask** | Chat in your language about bills, food, health, housing, buses, immigration or legal help, English classes, jobs, or phone and internet. Returns program cards, live links, and the exact words to say on the phone to get a free interpreter. | `search` on ~25 trusted domains (City, County, State, federal, vetted nonprofits). If fewer than 3 results come back, it tops up from the open web and labels those as community sources to double-check. |
| **What can I get?** | 4-question eligibility screener using the FY2026 poverty-level table. Ranks programs as "likely", "worth checking" or "may already have". | Program facts were gathered with Tavily search and extract |
| **Updates** | Lists recent program changes and re-checks every program's official page for changes. | `extract` each source page, hash it, compare with the last snapshot (`data/snapshots.json`) |

## How a question flows

1. Resident types "Hóa đơn điện của tôi quá cao" ("my electric bill is too high").
2. The server finds the topic (AI mode: Claude detects the language and writes an English search query).
3. Tavily searches trusted City, County, State, federal and nonprofit sites, and the open web if those come up short.
4. The reply shows the pre-translated program card, plus a Claude-written answer in AI mode, the live sources, and "Vietnamese, interpreter please" to say on the phone.

## Files

- `server.js`: HTTP server, Tavily (API or CLI), optional Claude calls, freshness monitor
- `data/programs.json`: 16 programs in 5 languages, each with a `provider` (city, county, state, federal, nonprofit, regional) and a source URL
- `TRUSTED_DOMAINS` in `server.js`: the list of sites Tavily searches first. Add a site there to trust it.
- `public/`: the phone-style UI (`index.html`, `app.js`, `styles.css`)

## Demo script (1 minute)

1. Switch to Tiếng Việt and tap "Hóa đơn điện của tôi quá cao". Point out the live official sources and the interpreter line.
2. Switch to العربية and open "What can I get?". Use household size 3, $3,000 income, uninsured, pregnant. Show the programs in Arabic, each labeled City, County, State or Nonprofit.
3. Open Updates and tap the check button. Tavily re-reads 16 program pages. Point out the rent assistance closure and the January 2027 fare change it tracks.

## Caveats

- Translations were written by AI and have not been checked by native speakers yet. Get them reviewed before real use.
- The screener estimates eligibility only. The SNAP and WIC rules are simplified to "worth checking".
- No personal data is stored. Chats are not saved.
- Program facts were last verified December 12, 2026. See `../austin-resources-and-use-cases.md` for sources.
