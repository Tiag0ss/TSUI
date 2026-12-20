---
name: sync-tsui-docs
description: Realign TSUI playground Usage snippets with live Examples, generated props, hash aliases, and the MCP catalogue. Use when docs Usage differs from the Example, after component API changes, or when the user asks to update usage.
---

# Sync TSUI docs

## Check

1. For each changed page, compare `usage` in `playground/catalog.ts` with the live demo in `playground/examples.tsx` or `playground/examplesExtra.tsx`.
2. Usage must show the same components, variants, props, and sample values as the Example.
3. Confirm Import names match the public exports used by Usage.
4. Confirm removed page ids still resolve through `PAGE_ALIASES` in `playground/App.tsx`.

## Update

1. Rewrite the Usage snippet from the live Example. Keep playground-only wrappers such as `Demo` out of Usage.
2. If props changed, run `node scripts/generate-catalog-props.mjs`.
3. Run `pnpm mcp:test` to refresh `mcp/data/catalog.json`.
4. Open the page in the playground and confirm Usage and Example describe the same demo.
