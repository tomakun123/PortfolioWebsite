# Thomas Motais De Narbonne | Portfolio

[Visit the portfolio](https://thomasmotaisportfolio.net) · [Projects & coursework](https://thomasmotaisportfolio.net/projects) · [Work experience](https://thomasmotaisportfolio.net/work)

I'm a computer science student at NYU Tandon. I built this site to share what I've worked on, the tools I've used, and what I'm studying.

The projects page lets visitors filter my work by AI, web development, or tools. Each card highlights what I built and the technologies behind it. For public repositories, the site pulls the latest update date directly from GitHub.

## How it works

- **React 19 and React Router 7** handle navigation. [App.jsx](src/App.jsx) defines the routes and keeps the header and footer consistent across pages.
- **Tailwind CSS 4** handles styling. The [global stylesheet](src/index.css) defines the theme, fonts, and colors.
- **JavaScript data files** keep portfolio content separate from the components that display it. A [custom hook](src/hooks/useGithubRepoMeta.js) fetches public repository metadata without an API key.
- **Vite 7** runs the development server and builds the site into static files for Hostinger.

## Run locally

Install Git, npm, and Node.js 20.19+ on the 20.x line or 22.12+.

```bash
git clone https://github.com/tomakun123/PortfolioWebsite.git
cd PortfolioWebsite
npm run setup
npm run dev
```

The setup script checks your Node.js version and installs dependencies. Open [localhost:5173](http://localhost:5173) or use the URL Vite prints if that port is busy.

## Update the portfolio

| Content | Where to edit |
| --- | --- |
| Bio, contact links, and resume path | [profile.js](src/data/profile.js) |
| Work experience | [works.js](src/data/works.js) |
| Project cards and filters | [projects.js](src/data/projects.js) |
| Courses and current semester | [coursework.js](src/data/coursework.js) |
| Skills, languages, and icons | [skills.js](src/data/skills.js) and [techIcons.js](src/data/techIcons.js) |
| Resume PDF, profile photo, and logos | [public/](public/) |

To add a project, copy an entry in `PROJECTS` and give it a unique `id`. Update the name, tagline, year, stack, and up to three bullet points. Choose one or more categories from `ai`, `web`, and `tools`. Set `featured` to `true` to place the card ahead of regular entries.

For a public project, set `repo` to the repository name and add `owner` if it belongs to another account. Omit `repo` for private projects. The first entry in `links` becomes the primary button.

## Check the production build

```bash
npm run lint
npm run build
npm run preview
```

Open [localhost:4173](http://localhost:4173) to review the generated `dist/` folder. Check the project filters, resume link, and navigation before publishing.

## Deployment

Each push to `main` runs the [GitHub Actions workflow](.github/workflows/deploy.yml). Once linting and the production build pass, the workflow uploads `dist/` to Hostinger. To redeploy the same commit, select **Deploy to Hostinger → Run workflow** in [Actions](https://github.com/tomakun123/PortfolioWebsite/actions).

<details>
<summary>Hostinger configuration and troubleshooting</summary>

Set the repository secrets `FTP_SERVER`, `FTP_USERNAME`, and `FTP_PASSWORD` in GitHub Actions. If the FTP account starts in the domain's home directory, set the repository variable `FTP_SERVER_DIR` to `public_html/`. Leave it unset if the account already opens in `public_html`.

If refreshing `/work` or `/projects` returns a 404, check that [public/.htaccess](public/.htaccess) reached the web root. It directs requests to `index.html` so React Router can load the requested page.

If a successful deployment still shows an older version, clear the Hostinger CDN cache and hard-refresh the page.

</details>
