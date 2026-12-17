# yakubov.codes

Source of my portfolio: [yakubov.codes](https://yakubov.codes)

**Otabek Yakubov**, SOC Analyst L1 (entry level), Tashkent.

## Stack

Static HTML, CSS and vanilla JavaScript. No framework and no build step on the server. Hosted on Netlify.

## Structure

| Path | Contents |
|---|---|
| `site/` | The website. This is the only folder that gets published. |
| `docs/` | Audit, phase reports and the design reference |
| `CLAUDE.md`, `PLAN.md` | Project notes and the redesign plan |
| `netlify.toml` | Netlify settings |

## Run it locally

```bash
python -m http.server 8000 -d site
```

Then open http://localhost:8000
