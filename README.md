# ifra-ui
# Ifra UI

**A reusable React component library built with React, TypeScript, and Vite.**

Ifra UI is a component library designed to help developers build consistent, maintainable, and type-safe React applications with reusable UI components and styling.

## Features

- ⚛️ Built with React and TypeScript
- ⚡ Vite-powered development and production builds
- 🎨 Separate CSS and design token exports
- 📘 TypeScript declaration support
- 🧪 Unit testing with Vitest and React Testing Library
- 📚 Component documentation with Storybook
- ♿ Designed to support accessible UI development
- 📦 Distributed as an npm package

## Tech Stack

| Technology | Purpose |
|---|---|
| React | UI components |
| TypeScript | Type safety |
| Vite | Development and library builds |
| Emotion | CSS-in-JS styling |
| Vitest | Unit testing |
| React Testing Library | Component testing |
| Storybook | Component documentation and development |
| ESLint | Code quality |

## Installation

Install the package from npm:

```bash
npm install ifra-ui
```

Install the required React dependencies if they are not already present:

```bash
npm install react react-dom
```

## Usage

Import components from the package entry point.

```tsx
import { Button } from "ifra-ui";

function App() {
  return (
    <main>
      <h1>Welcome to Ifra UI</h1>
      <Button>Get Started</Button>
    </main>
  );
}

export default App;
```

> Replace `Button` and its props with components actually exported by the library.

### Import Styles

Import the library stylesheet in your application entry point:

```tsx
import "ifra-ui/styles.css";
```

If your application needs design tokens separately, import them with:

```tsx
import "ifra-ui/tokens.css";
```

The exact import order and whether both stylesheets are required depend on how the library defines its styles and tokens.

## Development Setup

Clone the repository:

```bash
git clone <your-repository-url>
cd ifra-ui
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build the library |
| `npm run build:app` | Build the application using the app-specific Vite configuration |
| `npm run typecheck` | Run TypeScript project checks |
| `npm run lint` | Run ESLint |
| `npm test` | Run unit tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage enabled |
| `npm run preview` | Preview the Vite production build |
| `npm run storybook` | Start Storybook on port 6006 |
| `npm run build-storybook` | Build the Storybook documentation site |

## Testing

Run unit tests:

```bash
npm test
```

Run tests with coverage:

```bash
npm run test:coverage
```

Recommended coverage areas:

- Component rendering and props
- User interactions and callbacks
- Variants and styling behavior
- Accessibility attributes
- Edge cases and conditional rendering
- Public component exports

## Build

Generate the production library:

```bash
npm run build
```

The build runs TypeScript project checks before invoking Vite.

The package is configured to expose the following build artifacts:

| Artifact | Purpose |
|---|---|
| `dist/ifra-ui.es.js` | ES module entry point |
| `dist/ifra-ui.umd.js` | UMD/CommonJS-compatible entry point |
| `dist/index.d.ts` | TypeScript declarations |
| `dist/ifra-ui.css` | Library stylesheet |
| `dist/tokens.css` | Design tokens stylesheet |

These files must be generated successfully by the build configuration before publishing.

## Package Exports

The package provides the following public entry points:

```ts
import { /* components */ } from "ifra-ui";

import "ifra-ui/styles.css";
import "ifra-ui/tokens.css";
```

React and React DOM are declared as peer dependencies, allowing consuming applications to provide their own compatible React versions.

## Publishing to npm

The `prepublishOnly` script automatically builds the library before publication.

Run:

```bash
npm login
npm publish
```

Before publishing, verify the package contents:

```bash
npm pack --dry-run
```

Check the generated package, declaration files, CSS exports, and entry points before releasing a version.

## Contributing

1. Create a feature branch.
2. Implement the component or improvement.
3. Add or update unit tests.
4. Run linting, type checks, tests, and the production build.
5. Submit a pull request with a clear description of the changes.

## License

Add the applicable license information before publishing or distributing the package.

---

**Ifra UI — Reusable components for modern React applications.**

