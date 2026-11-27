# My projects: web-portfolio

Name: Georgy Kuchvalskiy
Group: PX-24
GitHub username: Skyffyy

Website: https://skyffyy.github.io/WEB_PROGR_I_GEORGY/

## What is in the folder

- `index.html` - home page with links to all projects
- `vizitkarte/` - business card (N1)
- `profils/` - profile page (N2-N8): `index.html`, `style.css` and an image gallery
- `todo/` - to-do list (N11)
- `hobbies/` - hobbies list (N12)
- `.gitignore` - Git ignores `Thumbs.db`, `desktop.ini` and `melnraksti/`

## Comments (N9, Git)

1. Git version and where I work: git --version returns git version 2.53.0.windows.2, I work in PowerShell.
2. GitHub username: Skyffyy.
3. "Untracked files" means the file is in the folder, but Git does not track it yet. It gets into the history only after git add and git commit.
4. Before .gitignore, git status showed melnraksti/ as untracked. After creating .gitignore the folder is no longer listed, because Git ignores it.
5. Staging is an in-between area where I choose which changes go into the next commit. Add and commit are two steps so I can make one commit per project: add only the files I need and leave the rest for later.
6. git restore profils/style.css undid the unsaved changes in the file and brought it back to the version from the last commit.
7. On GitHub I see the same number of commits as git log --oneline (27 right now).

## Extra (N9)

- On GitHub, when I open a commit, I see the same changes as in git diff: removed lines in red with -, added lines in green with +.
- git log --stat: the commit "Pievieno sākumlapu" changed the most files (14).
- Thumbs.db is not in any commit, because it is listed in .gitignore and Git never adds it.

## Comments (N10, GitHub Pages)

1. git status and commits: GitHub shows the same number of commits as git log --oneline (27 right now).
2. The file must be called exactly index.html, because the server opens it automatically when the address has no file name. Otherwise you would have to type the full path to the file.
3. My address: https://skyffyy.github.io/WEB_PROGR_I_GEORGY/. I waited a few minutes.
4. What broke and why: at first the CSS did not work, so the page had no styles. The path to the CSS file did not match the real file (GitHub Pages cares about uppercase and lowercase letters, Windows does not). After fixing the path the styles loaded.
5. On the phone: at first the sizes were wrong and the page did not fit the screen like in DevTools at 390px. After fixing the layout it looks the same as in DevTools.
6. README.md contains the website link and these comments.
7. Between git push and the new page, GitHub runs a job in the Actions tab: it builds the site from the repository and publishes it. This takes a few minutes, so the new version appears with a small delay. If I see the old version, the browser shows its cache, Ctrl+F5 helps.

## Extra (N10)

- The link /profils/index.html (with a slash at the start) goes to the domain root (skyffyy.github.io/profils/index.html), not to my repository, because a path starting with a slash counts from the server root. That is why it gives 404.
- melnraksti/ gives 404 online, because the folder is in .gitignore, was never committed and is not on GitHub.
