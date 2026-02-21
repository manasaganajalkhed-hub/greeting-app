# Git setup and push to GitHub

Run these commands in **PowerShell** or **Git Bash** from this folder (`kodnest project`).

## 1. Initialize Git and add remote

```powershell
cd "c:\Users\admin\kodnest project"

git init
git remote add origin https://github.com/manasaganajalkhed-hub/greeting-app.git
```

## 2. Add all files and commit

```powershell
git add .
git status
git commit -m "Add modern greeting web app with animations and tests"
```

## 3. Push to GitHub

```powershell
git branch -M main
git push -u origin main
```

If the remote already has content (e.g. README), use:

```powershell
git pull origin main --allow-unrelated-histories
git push -u origin main
```

---

**One-liner (after `git init` and remote are set):**

```powershell
git add . ; git commit -m "Add modern greeting web app with animations and tests" ; git branch -M main ; git push -u origin main
```

**Note:** You may be prompted for your GitHub username and password. Use a [Personal Access Token](https://github.com/settings/tokens) instead of your account password when prompted.
