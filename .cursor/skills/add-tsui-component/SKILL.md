---
name: add-tsui-component
description: Add or extend a TSUI React component with source, styles, public exports, playground docs, generated props, and MCP catalogue. Use when creating a component, adding a variant, or exposing a new public API in @tiag0ss/tsui.
---

# Add a TSUI component

## Before coding

1. Search existing components. If the job already exists, extend that API instead of adding a near-duplicate.
2. Choose the public name, group, and whether it belongs on `@tiag0ss/tsui` or a subpath.

## Implement

1. Add `src/components/Name.tsx` with typed props and `tsui-*` classes.
2. Add styles with `--tsui-*` tokens in the matching file under `src/styles/`.
3. Export the component and public types from `src/index.ts` or the subpath entry.

## Document

1. Add a `playground/catalog.ts` entry: id, title, group, summary, importNames, usage, props, notes.
2. Add a live example in `playground/examples.tsx` or `playground/examplesExtra.tsx`.
3. Make Usage match the Example exactly.
4. Run `node scripts/generate-catalog-props.mjs`.
5. Run `pnpm typecheck`, `pnpm test`, and `pnpm mcp:test`.
6. Open `http://127.0.0.1:5177/#/<id>` and exercise the demo.
