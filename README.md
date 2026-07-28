# InsightX Dashboard

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-19.0-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-8.1-purple.svg)](https://vitejs.dev/)
[![Material UI](https://img.shields.io/badge/Material--UI-9.2-007FFF.svg)](https://mui.com/)
[![PWA Ready](https://img.shields.io/badge/PWA-Ready-success.svg)](#)

![InsightX Hero Preview](./docs/hero_placeholder.png) <!-- Placeholder -->

InsightX is an enterprise-grade, robust, and highly-performant Progressive Web Application (PWA) designed to visualize global economic metrics in real-time. Powered by the World Bank API, this platform delivers comprehensive insights into GDP, population, and life expectancy through an accessible, highly customizable, and beautiful user interface.

## ✨ Features

- **Global Analytics Dashboard**: Visualizes GDP trends, population distributions, and life expectancy across the globe.
- **Interactive Visualizations**: Powered by Plotly.js, offering interactive zooming, panning, tooltips, and dynamic chart comparisons.
- **Comprehensive Customization**: Dynamic dark/light theming, custom routing per user, customizable UI dashboards (hide/show panels), and global timezone/language support.
- **Data Grids & Exports**: Explore raw data via high-performance DataGrids and instantly export information to CSV format.
- **Enterprise PWA**: Installable as a standalone app, fully accessible (WCAG 2.1 AA), offline-ready with Workbox caching, and highly optimized for SEO.
- **State Management**: Robust local storage and memory state handling using Zustand and TanStack React Query.

## 🚀 Technology Stack

- **Framework**: React 19, Vite
- **Routing**: React Router DOM v7
- **Styling & UI**: Material UI (MUI), Emotion, Framer Motion
- **State Management**: Zustand, TanStack React Query
- **Data Visualization**: Plotly.js (react-plotly.js)
- **Data Fetching**: Axios (Interceptors configured for reliability)
- **Code Quality**: ESLint/Oxlint, React Hook Form for robust validations

## 📂 Folder Structure

```
insightx_dashboard/
├── public/                 # Static assets (Favicons, manifest.json)
├── src/
│   ├── api/                # Axios configurations and World Bank API endpoints
│   ├── components/         # Reusable UI components (Cards, Charts, Layout)
│   ├── hooks/              # Custom React Query and data transformation hooks
│   ├── layouts/            # Dashboard and application layouts
│   ├── pages/              # Primary route views (Dashboard, Charts, Settings)
│   ├── routes/             # Route configurations and protection guards
│   ├── store/              # Zustand global state (Auth, Settings, App Data)
│   ├── theme/              # MUI Theme configuration and token mapping
│   ├── utils/              # Helper utilities and formatters
│   ├── App.jsx             # Root React component
│   └── main.jsx            # Application entry point
├── .env.example            # Environment variables template
├── netlify.toml            # Netlify deployment configuration
├── vercel.json             # Vercel deployment configuration
├── vite.config.js          # Vite and PWA configuration
└── package.json            # Project dependencies and scripts
```

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/insightx_dashboard.git
   cd insightx_dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Copy the example environment file and adjust if necessary:
   ```bash
   cp .env.example .env
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:5173` to explore the dashboard.

## 📦 Production Build & Deployment

To build the application for production:

```bash
npm run build
```

This will generate an optimized, PWA-ready bundle in the `/dist` directory. You can preview this build using:

```bash
npm run preview
```

### Deploying to Vercel
The repository includes a `vercel.json` file designed to handle Single Page Application (SPA) routing automatically. Just import the Git repository into Vercel, and deployment will require zero extra configuration.

### Deploying to Netlify
The repository includes a `netlify.toml` file to manage SPA routing. Import the repository into Netlify for a fully automated build process.

## 🔮 Future Improvements

- Fully integrated multi-lingual i18n support.
- Real-time WebSockets integration for live data updates.
- Extended OAuth2 integration (Google, GitHub SSO).

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ✍️ Author

Designed & Engineered by **InsightX** - [Portfolio/Website URL]
