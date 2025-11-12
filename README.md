# @flick/create-app

Scaffolding tool for creating new Flick applications with one command.

## Usage

```bash
# Using npx (no installation required)
npx @flick/create-app my-flick-app

# Using npm
npm create @flick/app my-flick-app

# Using yarn
yarn create @flick/app my-flick-app

# Using pnpm
pnpm create @flick/app my-flick-app
```

Then follow the prompts!

After the project is created:

```bash
cd my-flick-app
npm install
npm run dev
```

## What's Included

The generated project includes:

- ⚡️ [Vite](https://vitejs.dev/) - Next generation frontend tooling
- 🎯 [TypeScript](https://www.typescriptlang.org/) - Type safety and better DX
- 🚀 [Flick](https://jsr.io/@flick) - Minimalist, high-performance frontend framework
- 🧪 [Vitest](https://vitest.dev/) - Unit testing framework
- 📦 Pre-configured build setup

## Project Structure

```
my-flick-app/
├── src/
│   ├── main.ts          # Application entry point
│   └── vite-env.d.ts    # Vite type declarations
├── index.html           # HTML template
├── package.json         # Project metadata
├── tsconfig.json        # TypeScript config
└── vite.config.ts       # Vite config
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Learn More

- [Flick Documentation](https://jsr.io/@flick)
- [Vite Documentation](https://vitejs.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

## License

MIT
