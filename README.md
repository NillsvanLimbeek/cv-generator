# CV Generator

This is a full-stack web application for generating CVs. It is built using the [Nuxt.js](https://nuxt.com/) 4 framework for [Vue.js](https://vuejs.org/).

The application features an integrated backend, a database, a user interface with pre-built components, and is configured for internationalization (i18n). It leverages [NuxtHub](https://hub.nuxt.com/) for deployment and database services.

## Key Technologies

This project integrates several modern technologies to create a cohesive full-stack experience.

### Framework: Nuxt.js

[Nuxt.js](https://nuxt.com/) is the backbone of the application. As a meta-framework for Vue.js, it provides a structured environment for building server-rendered applications, static websites, and more. This project utilizes Nuxt for its file-based routing, integrated server engine for API endpoints (`/server/api`), and its extensive module ecosystem.

### UI: Nuxt UI & Tailwind CSS

The user interface is built with [Nuxt UI](https://ui.nuxt.com/), a component library that provides a set of accessible, themeable, and production-ready components. It is built on top of [Tailwind CSS](https://tailwindcss.com/), allowing for deep customization and a utility-first styling approach.

### Database: Drizzle ORM & NuxtHub

[Drizzle ORM](https://orm.drizzle.team/) is a TypeScript ORM used for all database interactions. It ensures type safety between the application code and the database schema. The schema itself is defined in files located at `server/database/schema/`. The project is connected to a serverless SQLite database provided by [NuxtHub](https://hub.nuxt.com/).

### State Management: TanStack Vue Query

Client-side data fetching and server state management are handled by [@tanstack/vue-query](https://tanstack.com/query/latest/docs/vue/overview). This library simplifies fetching, caching, synchronizing, and updating server data in the UI, providing a more responsive and reliable user experience.

### Internationalization: Inlang & ParaglideJS

The application is set up for multiple languages using [Inlang](https://inlang.com/), a comprehensive solution for managing translations (also called internationalization or i18n). It uses the [ParaglideJS](https://inlang.com/m/gerre34r/paraglide-js) compiler to integrate the translation files in a fully type-safe manner, reducing potential runtime errors.

### Authentication

The project uses [`better-auth`](https://better-auth.com/) for handling user authentication and authorization. This library provides robust features for managing user sessions and access control, integrated with the Nuxt server routes for secure backend operations.

### Deployment: NuxtHub

The entire application is deployed on [NuxtHub](https://hub.nuxt.com/), which provides a zero-configuration deployment experience for Nuxt projects. It automatically handles the deployment of the Nuxt application, serverless functions, and the integrated D1 database.

## Getting Started

Before running the application, you need to set up the environment variables. Copy the `.env.example` file to a new file named `.env`:

```bash
cp .env.example .env
```

Then, open the `.env` file and add your Google Client ID and Secret. These are required for Google Drive.

```
GOOGLE_CLIENT_ID="your_google_client_id"
GOOGLE_CLIENT_SECRET="your_google_client_secret"
```

Next update the BETTER_AUTH_SECRET. This is required for user authentication and authorization

```
BETTER_AUTH_SECRET=""
```

### Installation

This project uses `pnpm` as the package manager. Install project dependencies by running:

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

- `pnpm dev`: Start the development server.
- `pnpm build`: Build the application for production.
- `pnpm preview`: Locally preview the production build.
- `pnpm lint`: Run ESLint to check for code style and quality issues.
- `pnpm db:generate`: Generate database migration files with Drizzle Kit based on schema changes.
- `pnpm machine-translate`: Use Inlang CLI to automatically translate language files.

## Development Conventions

### Project Structure

- **`app/`**: Contains the Nuxt frontend application. This includes Vue components, pages, layouts, composables, and static assets.
- **`server/`**: Contains the backend logic.
  - `server/api/`: API routes are defined here. Each file or directory structure maps to an API endpoint (e.g., `server/api/users/index.get.ts` handles `GET /api/users`).
  - `server/database/schema/`: Drizzle ORM schema definitions. Each file defines a database table. Modify files here to change the database structure.
  - `server/utils/`: Shared server-side utilities, like the `drizzle.ts` setup.
- **`project.inlang/`**: Configuration for the internationalization (i18n) setup.
- **`drizzle.config.ts`**: Configuration file for Drizzle Kit (migration generation tool).

### Database Migrations

The project uses Drizzle ORM to manage the database schema. To update the database:

1. Modify the table definitions in the `server/database/schema/` directory.
2. Run the `pnpm db:generate` command to create a new SQL migration file in `server/database/migrations/`.

NuxtHub will automatically apply these migrations upon deployment.

### Code Style

The project follows the rules defined in `eslint.config.js`, which uses `@antfu/eslint-config`. Key conventions include:

- Semicolons are required.
- Use `pnpm lint` to check your code before committing.
