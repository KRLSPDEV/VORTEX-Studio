# VORTEX Studio

**Create. Script. Build. Play.**

VORTEX Studio is an Android-first, browser-based Roblox development workspace. The project shares one React + TypeScript interface across the web and Android app shell.

## Current prototype
- Responsive dark studio dashboard
- Luau editor powered by Monaco
- Workspace navigation and project explorer mockup
- Output panel and preview placeholder
- AI assistant conversation UI (backend not connected yet)
- Capacitor Android configuration
- GitHub Actions workflow for GitHub Pages deployment

## Requirements
- Node.js 20+
- npm

## Run locally
```bash
npm install
npm run dev
```

## Build web app
```bash
npm run build
```

## Android
Install the Android platform and Capacitor CLI, then run:
```bash
npm install -D @capacitor/cli
npx cap add android
npm run build
npx cap sync android
npx cap open android
```
Build the APK from Android Studio or add a dedicated Android CI workflow.

## Important scope note
This is an early UI and editor prototype, not a replacement for the full Roblox Studio engine. It does not yet execute Luau in Roblox, publish experiences, or connect to Roblox accounts. Those features require supported Roblox APIs and secure integrations.

## License
MIT — see [LICENSE](LICENSE).
