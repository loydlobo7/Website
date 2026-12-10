# BuiltByLoyd Portfolio

The personal portfolio of **Loyd Lobo**, Software Engineer (Applied AI, Automation, IoT and Smart Home).

**Live site:** [builtbyloyd.netlify.app](https://builtbyloyd.netlify.app/)
**Current release:** [v2.0.0](https://github.com/loydlobo7/Website/releases/tag/v2.0.0)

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

## Deploy

The site is hosted on **Netlify** and deployed manually with Netlify Drop:

1. `npm run build`
2. Netlify: open the site, go to **Deploys**, and drag the `dist` folder onto the drop area.

## Release process

Versions follow [semantic versioning](https://semver.org/): **MAJOR.MINOR.PATCH**.

| Change | Example | Bump |
| --- | --- | --- |
| Typo, broken link | fix a project link | PATCH: 2.0.0 to 2.0.1 |
| New content or feature | add a project, YouTube auto-feed | MINOR: 2.0.0 to 2.1.0 |
| Redesign | new layout or theme | MAJOR: 2.0.0 to 3.0.0 |

Steps (PowerShell):

```powershell
# 1. commit the work
git add -A
git commit -m "feat: describe the change"
git push

# 2. bump "version" in package.json, then
git commit -am "chore: release v2.1.0"
git push

# 3. tag the release
git tag -a v2.1.0 -m "Portfolio v2.1.0"
git push origin v2.1.0

# 4. build and package
npm run build
Compress-Archive -Path dist\* -DestinationPath portfolio-v2.1.0.zip

# 5. publish the release with the zip attached
gh release create v2.1.0 portfolio-v2.1.0.zip --title "v2.1.0" --generate-notes

# 6. deploy dist/ with Netlify Drop, then remove the local zip
Remove-Item portfolio-v2.1.0.zip
```

Each release keeps the exact files that were live. To roll back, download an older release's zip, unzip it, and drag the folder into Netlify.

## Release history

| Version | Date | Highlights |
| --- | --- | --- |
| [v2.0.0](https://github.com/loydlobo7/Website/releases/tag/v2.0.0) | 10 Dec 2026 | Software engineer focus; CASABOT experience; open source projects (HeadCount, Home Assistant PR); AI, cloud and networking skills; new photo; CV hosted on the site |

## Contact

- Email: [lloydlobo7@gmail.com](mailto:lloydlobo7@gmail.com)
- LinkedIn: [linkedin.com/in/loydlobo](https://www.linkedin.com/in/loydlobo/)
- GitHub: [github.com/loydlobo7](https://github.com/loydlobo7)
- YouTube: [@BuiltByLoyd](https://www.youtube.com/@BuiltByLoyd)
