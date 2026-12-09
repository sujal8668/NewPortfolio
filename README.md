# Sujal Parmar — React Portfolio

A responsive React + Vite portfolio inspired by the structure and visual language of the supplied Aathif Zahir website mirror, rebuilt as an original implementation and personalized for Sujal Parmar.

## Stack
- React
- Vite
- Tailwind CSS v4 (Vite plugin)
- Framer Motion
- Lucide React

## Run locally
```bash
npm install
npm run dev
```

For Windows PowerShell where `npm.ps1` is blocked, use:
```powershell
npm.cmd install
npm.cmd run dev
```

If `node` is not recognized in the VS Code terminal, run:
```powershell
$env:Path = "C:\Program Files\nodejs;$env:Path"
```

## Production build
```bash
npm run build
```

## Personalize before publishing
- Replace `your.email@example.com` in `src/App.jsx` with your real email.
- Replace the LinkedIn and GitHub profile URLs with your own profile links.
- Add a real portrait in `src/App.jsx` if desired; the current monogram portrait is an intentional placeholder.
- Add verified GitHub repository URLs to the project cards if you want visitors to inspect the source.
- Review all project descriptions and remove any details that do not match your actual implementation.

## Notes
The supplied archive contained an offline mirror of the reference website. Its homepage text and layout were used as design reference; this project is newly implemented React source, not copied Framer runtime code. The original person's portrait and personal details are not reused.
