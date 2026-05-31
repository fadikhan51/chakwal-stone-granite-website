# Chakwal Stone & Granite Website

Static Next.js website for Chakwal Stone & Granite Co.

## Development

```bash
npm install
npm run dev
```

## Build (static export)

```bash
npm run build
```

Static files are output to the `out/` directory.

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/       # Reusable UI and section components
│   ├── home/         # Homepage sections
│   ├── layout/       # Navbar, Footer
│   └── ui/           # Shared UI primitives
├── content/          # JSON content files
├── helpers/          # Helper re-exports
├── lib/              # Content loaders, constants
├── styles/           # Global and modular styles
└── utils/            # Utility functions
public/
└── assets/           # Static assets
```
