
# Mohamed Aziz Abdellaoui - Portfolio

A modern, responsive portfolio website built with React, showcasing my work as a Junior Cybersecurity Analyst specializing in Security Automation & AI.

## 🚀 Features

- **Modern React 18** with functional components and hooks
- **Responsive Design** with TailwindCSS
- **3D Graphics** with React Three Fiber
- **Smooth Animations** with Framer Motion
- **Performance Optimized** with lazy loading and memoization
- **SEO Friendly** with proper meta tags
- **PWA Ready** with service worker support
- **Error Boundaries** for better user experience

## 🛠️ Tech Stack

- React 18.3+
- TailwindCSS 3.4+
- Framer Motion 12+
- React Three Fiber 9+
- React Router 6+
- EmailJS for contact form

## 📦 Installation & Setup

### Local Development

```bash
git clone https://github.com/aziz16abdellaoui/Portfolio_React.git
cd Portfolio_React
npm install
cp .env.example .env.local   # fill in your EmailJS values, see "Environment variables" below
npm start
```

The app will be available at http://localhost:3000

### Environment variables

The contact form uses [EmailJS](https://www.emailjs.com/). Its service/template/public key are **not** hardcoded in
source — they're read from build-time env vars:

```
REACT_APP_EMAILJS_SERVICE_ID=
REACT_APP_EMAILJS_TEMPLATE_ID=
REACT_APP_EMAILJS_PUBLIC_KEY=
```

Copy `.env.example` to `.env.local` (gitignored, never committed) and fill in the real values from your
[EmailJS dashboard](https://dashboard.emailjs.com/admin). For production:
- **Heroku**: set the same three variables with `heroku config:set REACT_APP_EMAILJS_SERVICE_ID=... --app <app-name>` (repeat for the other two) — Heroku rebuilds from source on every deploy and needs them at build time.
- **GitHub Actions**: add the same three as repository secrets (Settings → Secrets and variables → Actions) so the CI build step can compile successfully.
- In the EmailJS dashboard, restrict the public key to your production domain(s) to prevent abuse from the exposed client-side key.

### Production Build

```bash
npm run build
npm run serve
```

## 🚀 Heroku Deployment

### Prerequisites
- Heroku CLI installed
- Git repository initialized
- Heroku account

### Deployment Steps

1. **Login to Heroku**
```bash
heroku login
```

2. **Create Heroku App**
```bash
heroku create your-portfolio-name
```

3. **Set Environment Variables**
```bash
heroku config:set GENERATE_SOURCEMAP=false
heroku config:set CI=false
```

4. **Deploy to Heroku**
```bash
git add .
git commit -m "Deploy optimized portfolio to Heroku"
git push heroku main
```

5. **Open Your App**
```bash
heroku open
```

### Quick Deployment (Automated)
Use the provided deployment scripts:

**For Windows:**
```bash
deploy-heroku.bat
```

**For Linux/Mac:**
```bash
chmod +x deploy-heroku.sh
./deploy-heroku.sh
```

### Heroku Configuration Files
- `Procfile` - Defines how to run the app
- `.env.production` - Production build flags (non-secret: `GENERATE_SOURCEMAP`, `CI`)
- `package.json` - Contains heroku-postbuild script

## 🔒 Security

- **Content Security Policy & security headers**: `public/serve.json` (copied to `build/serve.json` by the CRA
  build, and read automatically by the `serve` package used in `Procfile`) sets CSP, `X-Frame-Options`,
  `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and HSTS on every response. Verify locally with
  `npm run build && npm run serve` then `curl -I http://localhost:3000`.
- **No hardcoded secrets**: EmailJS IDs are read from `REACT_APP_EMAILJS_*` env vars (see "Environment variables"
  above), not committed to source.
- **No third-party hotlinked assets**: favicon, app icons, and OG images are served from `public/`, not external
  image hosts.
- **Dependency scanning**: `npm audit` runs in CI on every push/PR (fails the build on a **critical** severity
  finding). As of this pass, `npm audit fix` brought the project from 58 vulnerabilities (1 critical, 31 high) down
  to 29 (0 critical, 13 high) — remaining findings are all inside `react-scripts`' dev-only build toolchain
  (`webpack-dev-server`, `ws`) and are never shipped to the production bundle. Fully resolving them requires either
  `npm audit fix --force` (downgrades `react-scripts` to a broken pre-release) or migrating off Create React App
  (e.g. to Vite) — out of scope for this pass; tracked as a known, accepted risk.
- **CodeQL**: static analysis runs in CI on every push/PR via `.github/workflows/ci.yml`.

## 🔁 CI/CD

Two GitHub Actions workflows live in `.github/workflows/`:
- **`ci.yml`** — on every push and pull request: install, lint, build, `npm audit --audit-level=critical`, and a
  CodeQL scan.
- **`deploy.yml`** — on push to `main`: re-runs the same checks, then deploys to Heroku via
  [`akhileshns/heroku-deploy`](https://github.com/akhileshns/heroku-deploy).

**Required GitHub repo secrets** (Settings → Secrets and variables → Actions):
| Secret | Purpose |
|---|---|
| `HEROKU_API_KEY` | From `heroku authorizations:create` or your Heroku account settings |
| `HEROKU_APP_NAME` | `aziz-portfolio-2024` |
| `HEROKU_EMAIL` | The email tied to your Heroku account |
| `REACT_APP_EMAILJS_SERVICE_ID` / `_TEMPLATE_ID` / `_PUBLIC_KEY` | Same values as your local `.env.local` — needed so the CI build step compiles |

These secrets must be added manually in the GitHub repo settings; they can't be set from code. Once added, every
push to `main` that passes lint/build/audit/CodeQL deploys automatically — manual `git push heroku main` (see
`HEROKU_DEPLOYMENT_GUIDE.md`) is now a fallback, not the primary path.

## 📈 Performance Optimizations

- ✅ **Lazy Loading**: Components are loaded on demand using React.lazy()
- ✅ **Code Splitting**: Automatic code splitting reduces initial bundle size
- ✅ **Memoization**: React.memo() prevents unnecessary re-renders
- ✅ **CSS Optimization**: Hardware acceleration with `will-change` and `transform3d`
- ✅ **Bundle Optimization**: Source maps disabled for production builds
- ✅ **Error Boundaries**: Graceful error handling with fallback UI
- ✅ **SEO Optimization**: Enhanced meta tags, Open Graph, and Twitter Cards
- ✅ **PWA Ready**: Web app manifest and service worker support
- ✅ **Security**: Added `rel="noopener noreferrer"` to external links
- ✅ **Dependency Updates**: Latest stable versions of all packages
- ✅ **Build Optimization**: Optimized production build process

## 🔧 What's Been Updated

### Dependencies & Security
- Updated React to 18.3+ with latest features
- Updated Framer Motion to v12+ for better animations
- Updated all critical dependencies to latest stable versions
- Fixed security vulnerabilities and added proper security attributes
- Added serve package for production deployment

### Performance Improvements
- Implemented lazy loading for all route components
- Added React.memo() to prevent unnecessary re-renders
- Optimized CSS animations with hardware acceleration
- Enhanced error handling with ErrorBoundary component
- Improved bundle size through code splitting

### SEO & PWA Enhancements
- Enhanced meta tags for better search engine visibility
- Added Open Graph and Twitter Card meta tags
- Updated manifest.json for PWA capabilities
- Improved favicon and app icon configuration

### Heroku Deployment Ready
- Added Procfile for Heroku process configuration
- Created production environment variables
- Added heroku-postbuild script for automated deployment
- Included deployment scripts for easy setup

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
