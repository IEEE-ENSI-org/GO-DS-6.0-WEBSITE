# GO-DS 6.0 Website

Website of GO-DS 6.0, the Go Data Science hackathon by IEEE ENSI Student Branch. It will be online at `ensi.ieee.tn/go-ds`.

Each teammate designs and builds **one section**. This repo only contains the empty starting point.

## The rules

1. **Never push to `main`.** Work on your own branch and open a pull request. GitHub refuses direct pushes.
2. **Only change your own section folder.** Ask the team before changing shared files.
3. **Merge only when CI is green** and a teammate has approved your pull request. GitHub blocks the merge until then.
4. **This repo is public.** Never commit passwords, tokens or keys, and never write unannounced event details in code, commits or pull requests.
5. **Use the standard [commit message format](#commit-messages).**

## Sections

Write your name next to your section in your first pull request.

| Section | Folder | Branch | Owner |
|---|---|---|---|
| Header and menu | `sections/header` | `section/header` | |
| Hero | `sections/hero` | `section/hero` | |
| About | `sections/about` | `section/about` | |
| Theme | `sections/theme` | `section/theme` | |
| Timeline | `sections/timeline` | `section/timeline` | |
| Previous edition | `sections/previous-edition` | `section/previous-edition` | |
| Sponsors | `sections/sponsors` | `section/sponsors` | |
| Ambassadors | `sections/ambassadors` | `section/ambassadors` | |
| Organizing board | `sections/board` | `section/board` | |
| Contact | `sections/contact` | `section/contact` | |
| Footer | `sections/footer` | `section/footer` | |

## 1. Install the tools (once)

You need **Git**, **Node.js 24 or newer** and the **GitHub CLI**.

### Windows

Open **PowerShell** and run:

```powershell
winget install --id Git.Git -e
winget install --id OpenJS.NodeJS.LTS -e
winget install --id GitHub.cli -e
```

Close PowerShell and open it again.

If you see "running scripts is disabled on this system" when you use `npm`, run this once:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

### Linux

Install Git and the GitHub CLI:

```bash
# Ubuntu / Debian
sudo apt update && sudo apt install git gh curl

# Fedora
sudo dnf install git gh curl

# Arch
sudo pacman -S git github-cli curl
```

Install Node.js with [nvm](https://github.com/nvm-sh/nvm#installing-and-updating) (follow the install step on that page, then open a new terminal):

```bash
nvm install 24
```

### Check it worked (Windows and Linux)

```bash
git --version
node --version
gh --version
```

`node --version` must show `v24` or higher.

## 2. Get the project (once)

The commands are the same on Windows and Linux from here on.

First accept the GitHub invitation you received by email, so you can push your branch. Then:

```bash
gh auth login
```

Choose **GitHub.com**, **HTTPS**, **Yes**, then **Login with a web browser**.

Tell Git who you are, using the email of your GitHub account:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Download and install the project:

```bash
gh repo clone IEEE-ENSI-org/GO-DS-6.0-WEBSITE
cd GO-DS-6.0-WEBSITE
npm install
```

`npm install` also turns on the protection that blocks pushes to `main`, so don't skip it.

## 3. Create your branch (once)

Replace `hero` with your section:

```bash
git switch main
git pull
git switch -c section/hero
```

## 4. Work on your section

```bash
npm run dev
```

Open **http://localhost:3000/go-ds/** (the `/go-ds/` part is needed). The page updates when you save. Press `Ctrl + C` to stop.

Your section starts in `sections/<name>/<name>.tsx`. Remove `className="placeholder"` when you begin, and put any extra components in the same folder.

**Colours**, as Tailwind classes such as `bg-midnight` or `text-ice`:

| Class name | Hex | Use |
|---|---|---|
| `midnight` | `#101321` | Main background |
| `steel` | `#315B78` | Secondary elements |
| `muted` | `#729BB5` | Accents |
| `ice` | `#B4C9D9` | Highlights |
| `frost` | `#E4EDF2` | Text |

**Fonts:** `font-sans` for main text, `font-mono` for the terminal style (Share Tech Mono). The official main font is Gilroy; Outfit replaces it until we have the files.

**Images:** put them in `assets/` and import them. Don't write the path as text, because it will break online.

```tsx
import Image from "next/image";
import logo from "@/assets/logos/go-ds.png";

<Image src={logo} alt="GO-DS 6.0" />
```

**Interactive components:** if you use `useState`, `useEffect` or animations, write `"use client";` on the first line of the file.

**Ready-made components:** you can take inspiration from [React Bits](https://reactbits.dev), [Magic UI](https://magicui.design), [Aceternity UI](https://ui.aceternity.com) and [Eldora UI](https://www.eldoraui.site). Tell the team before you install a new package.

## 5. Save and push

First run the same checks as CI:

```bash
npm run check
```

Then:

```bash
git status
git add sections/hero
git commit -m "feat(hero): add layout"
git push -u origin section/hero
```

Also add your images if you have any, for example `git add assets/hero`. After the first push, `git push` is enough. Push often, even if you haven't finished.

### Commit messages

We use [Conventional Commits](https://www.conventionalcommits.org):

```
type(section): short description
```

| Type | Use it for | Example |
|---|---|---|
| `feat` | Something new | `feat(hero): add register button` |
| `fix` | A bug fix | `fix(timeline): correct dates on mobile` |
| `style` | Code formatting only, no visible change | `style(about): format code` |
| `refactor` | Reorganizing code, same result | `refactor(board): split card component` |
| `perf` | Making it faster | `perf(hero): compress background image` |
| `docs` | README or comments | `docs: explain setup on Windows` |
| `chore` | Packages, settings, maintenance | `chore: update dependencies` |
| `ci` | The CI workflow | `ci: update Node version` |

- Write in English, in lowercase, with no full stop at the end.
- Start with a verb: `add`, `fix`, `remove`, not `added` or `fixes`.
- Keep it under 72 characters.
- The section is your folder name. Leave it out if the change isn't about one section.
- Make one commit per change, so each message stays simple.

Changing colours, spacing or layout is `feat` or `fix`, not `style`.

| Bad | Good |
|---|---|
| `update` | `feat(sponsors): add logo grid` |
| `final final` | `fix(contact): align form on mobile` |
| `Added the hero section and fixed footer.` | Two commits: `feat(hero): add title and date` and `fix(footer): correct links` |

Use the same format for the title of your pull request.

## 6. Open a pull request

```bash
gh pr create --base main --web
```

Fill in the form and add screenshots. CI then checks the code style, the types and the build:

- **Green:** ask a teammate to review, then merge.
- **Red:** open the failed check, fix the problem, commit and push again. The pull request updates itself.

## Get the latest changes from main

Do this before you open a pull request, and when a teammate's work was merged. Commit your work first.

```bash
git fetch origin
git merge origin/main
npm install
```

If Git reports a **conflict**, open the file, keep the right lines, delete the `<<<<<<<`, `=======` and `>>>>>>>` markers, then:

```bash
git add .
git commit
```

## Common problems

**"STOP: never push to main"**
You are on `main`. If you already committed there, move your work to your branch:

```bash
git switch -c section/hero
git push -u origin section/hero
```

If that branch already exists, ask for help before you do anything else.

**The page shows 404**
Open `http://localhost:3000/go-ds/`, not `http://localhost:3000/`.

**"Permission denied" or error 403 when you push**
Accept the GitHub invitation, then check your account with `gh auth status`.

**It works on Windows but fails in CI**
Check capital letters in file names: `Hero.tsx` and `hero.tsx` are different files on Linux.
