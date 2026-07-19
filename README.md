# Party Menu Application

A responsive food discovery web app for browsing, filtering, and saving dishes from a curated party menu. Built with React 19, React Router DOM 7, and Vite 6.

## Live Demo

🔗 [Live App](YOUR_DEPLOYMENT_URL_HERE)

## Tech Stack

- React 19
- React Router DOM 7
- Vite 6
- Plain CSS

## Features

- **Authentication** — Sign in via a live API endpoint; session persisted in localStorage.
- **Protected Routing** — The main Menu page requires authentication; all other pages are public.
- **Browse & Filter** — Filter dishes by category (Starter, Main, Sides, Desert) and diet (Veg, Non-Veg), plus name search.
- **Food Detail View** — Full description, ingredients list, and servings for each dish.
- **Save Recipes** — Save/unsave dishes; saved list persists in localStorage.
- **Responsive Design** — Works across desktop, tablet, and mobile widths.

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

### Installation

```bash
git clone <your-repo-url>
cd party-menu-app
npm install
```

### Run Locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

## Test Credentials

| Field    | Value              |
|----------|--------------------|
| Email    | admin@example.com  |
| Password | admin123           |

## Project Structure