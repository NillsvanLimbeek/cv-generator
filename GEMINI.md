# Gemini Context: CV Generator

This document provides context for the "CV Generator" project to help Gemini assist with development tasks.

## Project Overview

This is a full-stack web application for generating CVs. It is built using the [Nuxt.js](https://nuxt.com/) 4 framework for [Vue.js](https://vuejs.org/).

The application features an integrated backend, a database, a user interface with pre-built components, and is configured for internationalization (i18n). It leverages [NuxtHub](https://hub.nuxt.com/) for deployment and database services.

### Key Technologies

-   **Framework**: [Nuxt.js](https://nuxt.com/) 4 (Vue.js)
-   **UI**: [Nuxt UI](https://ui.nuxt.com/) & [Tailwind CSS](https://tailwindcss.com/)
-   **Backend**: Nuxt server routes located in `server/api/`
-   **Database ORM**: [Drizzle ORM](https://orm.drizzle.team/)
-   **Database**: SQLite (via NuxtHub's integrated D1 database)
-   **State Management**: [@tanstack/vue-query](https://tanstack.com/query/latest/docs/vue/overview)
-   **Internationalization (i18n)**: [Inlang](https://inlang.com/) with [ParaglideJS](https://inlang.com/m/gerre34r/paraglide-js)
-   **Linting**: [ESLint](https://eslint.org/) with `@antfu/eslint-config`
-   **Package Manager**: [pnpm](https://pnpm.io/) is used in this project (based on `pnpm-lock.yaml`).

## Getting Started

### Installation

Install project dependencies using pnpm:

```bash
pnpm install
```

### Running the Development Server

To start the local development server, which includes hot-reloading for both frontend and backend changes, run:

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`.

## Key Commands

The following commands are defined in `package.json`:

-   `pnpm dev`: Start the development server.
-   `pnpm build`: Build the application for production.
-   `pnpm preview`: Locally preview the production build.
-   `pnpm lint`: Run ESLint to check for code style and quality issues.
-   `pnpm db:generate`: Generate database migration files with Drizzle Kit based on schema changes.
-   `pnpm machine-translate`: Use Inlang CLI to automatically translate language files.

## Development Conventions

### Project Structure

-   **`app/`**: Contains the Nuxt frontend application. This includes Vue components, pages, layouts, composables, and static assets.
-   **`server/`**: Contains the backend logic.
    -   `server/api/`: API routes are defined here. Each file or directory structure maps to an API endpoint (e.g., `server/api/users/index.get.ts` handles `GET /api/users`).
    -   `server/database/schema/`: Drizzle ORM schema definitions. Each file defines a database table. Modify files here to change the database structure.
    -   `server/utils/`: Shared server-side utilities, like the `drizzle.ts` setup.
-   **`project.inlang/`**: Configuration for the internationalization (i18n) setup.
-   **`drizzle.config.ts`**: Configuration file for Drizzle Kit (migration generation tool).

### Database Migrations

The project uses Drizzle ORM to manage the database schema. To update the database:

1.  Modify the table definitions in the `server/database/schema/` directory.
2.  Run the `pnpm db:generate` command to create a new SQL migration file in `server/database/migrations/`.

NuxtHub will automatically apply these migrations upon deployment.

### Code Style

The project follows the rules defined in `eslint.config.js`, which uses `@antfu/eslint-config`. Key conventions include:
-   Semicolons are required.
-   Use `pnpm lint` to check your code before committing.
