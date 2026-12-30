# BuiltByLoyd Portfolio

The personal portfolio of **Loyd Lobo**, Software Engineer (Applied AI, Automation, IoT and Smart Home).

**Live site:** [builtbyloyd.netlify.app](https://builtbyloyd.netlify.app/)
**Current release:** [v2.1.0](https://github.com/loydlobo7/Website/releases/tag/v2.1.0)

![Portfolio projects section](docs/screenshot.png)

## What is on the site

| Section | Shows |
| --- | --- |
| Hero | Name, role, CV download, social links |
| About | Short story, location, experience, focus areas |
| YouTube | BuiltByLoyd channel and featured videos |
| Skills | Skill cards and technology groups with brand icons |
| Projects | Open source, CASABOT and personal projects, with category filters and detail pop-ups |
| Experience | Timeline of roles, from CASABOT to internships |
| Education, Certifications, Volunteer | Degree, courses, awards and community work |
| Contact | Contact form and links |

## Tech stack

- **React 18** with **TypeScript**, built with **Vite**
- **Tailwind CSS** for styling (cyberpunk theme, Orbitron and Space Mono fonts)
- **Framer Motion** and **GSAP** for animation
- **Three.js** (`@react-three/fiber`, `drei`) for 3D elements
- **lucide-react** and **react-icons** for icons
- First version generated with [bolt.new](https://bolt.new), then maintained by hand

## Run it locally

Needs [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install        # install dependencies (first time only)
npm run dev        # development server with live reload: http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the dist/ build: http://localhost:4173
```

## Project structure

```
index.html                 page title, fonts
public/Loyd_Lobo_CV.pdf    CV behind the "Download / View CV" button
src/App.tsx                section order and footer
src/components/            one file per section (Hero.tsx, Projects.tsx, ...)
src/components/images/     photos and logos, imported by the components
docs/screenshot.png        image used in this README
```

## Updating content

All content lives in plain arrays at the top of each component, so most updates are a small edit.

| To change | Edit |
| --- | --- |
| A project | `projects` array in `src/components/Projects.tsx` (add `source` for a "Source Code" button) |
| A job | `experiences` array in `src/components/Experience.tsx` |
| Skills | `skillsList` and `techCategories` in `src/components/Skills.tsx` |
| Certificates or awards | `certifications` and `achievements` in `src/components/Certifications.tsx` |
| YouTube videos | `videos` array in `src/components/YouTubeChannel.tsx` |
| The CV | replace `public/Loyd_Lobo_CV.pdf` (keep the file name) |
| Your photo | replace `src/components/images/loydytedited.webp` (keep the file name) |

New images go in `src/components/images/` and are imported at the top of the component, for example `import myImage from './images/my-image.jpg';`.

## Workflow: from code change to live site

All commands are for **PowerShell**, run inside the project folder:

```powershell
cd "D:\Personal Projects\Website"
```

### First-time setup (once per computer)

```powershell
git clone https://github.com/loydlobo7/Website.git
cd Website
npm install          # install dependencies
gh auth login        # sign in to GitHub CLI (needed for releases)
```

### Step 1. Make and test the change

```powershell
git pull                 # get the latest code first
npm run dev              # open http://localhost:5173, edit files, the page reloads by itself
```

Stop the dev server with `Ctrl + C` when done, then check the production build:

```powershell
npm run build            # must finish with "built in ..." and no errors
npm run preview          # open http://localhost:4173 and click through every section
```

Check: no broken images, links open the right pages, the CV button works, and the mobile view looks right (browser dev tools, `F12`, phone icon).

### Step 2. Choose: quick update or release

| Situation | Do |
| --- | --- |
| README or docs only, nothing on the website changes | **Quick update** (Step 3 only, no deploy) |
| Anything visible on the website changes | **Release** (Steps 3 to 7) |

### Step 3. Commit and push

```powershell
git status                               # see what changed
git add -A                               # stage everything (zips are ignored)
git commit -m "feat: add new project"    # describe the change
git push
```

Commit message prefixes:

| Prefix | Use for |
| --- | --- |
| `feat:` | new content or feature |
| `fix:` | correcting something broken or wrong |
| `docs:` | README or documentation only |
| `chore:` | version bumps, cleanup |

### Step 4. Bump the version (before tagging)

Pick the new number using semantic versioning, **MAJOR.MINOR.PATCH**:

| Change | Example | Bump |
| --- | --- | --- |
| Small fix | typo, broken link, missing logo | PATCH: 2.0.1 to 2.0.2 |
| New content or feature | new project, new section, YouTube auto-feed | MINOR: 2.0.1 to 2.1.0 |
| Redesign | new layout or theme | MAJOR: 2.0.1 to 3.0.0 |

1. In `package.json`, change `"version"` to the new number.
2. In this README, update **Current release** at the top and add a row to **Release history**.
3. Commit with the **same** version number:

```powershell
git commit -am "chore: release v2.1.0"
git push
```

### Step 5. Tag the release

```powershell
git tag -a v2.1.0 -m "Portfolio v2.1.0"
git push origin v2.1.0     # a normal git push does not send tags
```

### Step 6. Build, package and publish the GitHub release

```powershell
npm run build
Compress-Archive -Path dist\* -DestinationPath portfolio-v2.1.0.zip
gh release create v2.1.0 portfolio-v2.1.0.zip --title "v2.1.0" --notes "Short description of what changed."
Remove-Item portfolio-v2.1.0.zip
```

Or on the website: **Releases**, **Draft a new release**, choose the tag, add a title and notes, attach the zip, **Publish release**.

### Step 7. Deploy to Netlify (automatic)

The repo is linked to Netlify, so **every push to `main` deploys the site**. Netlify runs `npm run build` and publishes `dist`. There is nothing to upload.

1. Push your commit (`git push`).
2. In [app.netlify.com](https://app.netlify.com), open **builtbyloyd**, then **Deploys**. The newest deploy shows **Building**, then **Published** (one to two minutes).
3. Open [builtbyloyd.netlify.app](https://builtbyloyd.netlify.app/) and press `Ctrl + F5` to bypass the cache. Check that the change is live.

If a deploy shows **Failed**, open it and read the build log; it is usually the same error `npm run build` gives on your PC. Netlify build settings: branch `main`, build command `npm run build`, publish directory `dist`.

Manual fallback (Netlify Drop): run `npm run build` and drag the **`dist`** folder onto the **Deploys** tab.

### Step 8. Verify

```powershell
git status                                   # "nothing to commit, working tree clean"
git log --oneline -3                         # your commits are on top
git tag                                      # the new tag is listed
gh release view v2.1.0                       # release exists, zip attached
```

### Quick reference (full release in one go)

```powershell
cd "D:\Personal Projects\Website"
npm run build; npm run preview                     # test, then Ctrl + C
git add -A; git commit -m "feat: describe the change"; git push
# edit version in package.json and README release history, then:
git commit -am "chore: release v2.1.0"; git push
git tag -a v2.1.0 -m "Portfolio v2.1.0"; git push origin v2.1.0
npm run build
Compress-Archive -Path dist\* -DestinationPath portfolio-v2.1.0.zip
gh release create v2.1.0 portfolio-v2.1.0.zip --title "v2.1.0" --notes "What changed"
Remove-Item portfolio-v2.1.0.zip
# drag dist into Netlify Deploys
```

### Fixing mistakes

| Problem | Fix |
| --- | --- |
| Typo in a release title or notes | `gh release edit v2.1.0 --title "v2.1.0" --notes "New notes"` |
| Forgot to bump `package.json` | Bump it, commit and push. Do not move the tag. |
| Tagged the wrong commit, release **not** published yet | `git tag -d v2.1.0`, then `git push origin --delete v2.1.0`, then tag again |
| A release went out with a bug | Fix it and publish a new PATCH release. Never reuse a version number. |
| Live site is broken | Download the previous release's zip from GitHub, unzip it, and drag that folder into Netlify Deploys. Or in Netlify **Deploys**, open an older deploy and click **Publish deploy**. |
| `npm run build` fails | Read the first error line; it names the file and line. Fix, then build again. |
| `gh` says not logged in | `gh auth login` |

## Release history

| Version | Date | Highlights |
| --- | --- | --- |
| [v2.1.0](https://github.com/loydlobo7/Website/releases/tag/v2.1.0) | 30 Dec 2026 | IoT and smart home focus; Embedded Engineer title; rule-based automation wording; Zigbee and Node-RED skills; latest CV; code clean-up (lint and type check pass, unused 3D code removed) |
| [v2.0.2](https://github.com/loydlobo7/Website/releases/tag/v2.0.2) | 11 Dec 2026 | Home Assistant PR marked as merged; updated CV |
| [v2.0.1](https://github.com/loydlobo7/Website/releases/tag/v2.0.1) | 10 Dec 2026 | CASABOT logo in the experience section |
| [v2.0.0](https://github.com/loydlobo7/Website/releases/tag/v2.0.0) | 10 Dec 2026 | Software engineer focus; CASABOT experience; open source projects (HeadCount, Home Assistant PR); AI, cloud and networking skills; new photo; CV hosted on the site |

## Contact

- Email: [lloydlobo7@gmail.com](mailto:lloydlobo7@gmail.com)
- LinkedIn: [linkedin.com/in/loydlobo](https://www.linkedin.com/in/loydlobo/)
- GitHub: [github.com/loydlobo7](https://github.com/loydlobo7)
- YouTube: [@BuiltByLoyd](https://www.youtube.com/@BuiltByLoyd)

## Licence

Copyright (c) 2026 Loyd Lobo. All rights reserved.

The source is public so you can see how the site is built. It is not open source: please do not copy, reuse or redeploy the code, design, text or images without written permission. See [LICENSE](LICENSE).
