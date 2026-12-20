---
name: merge-tsui-components
description: Merge near-duplicate TSUI components into one public API with variants or props, then update exports, docs, aliases, and MCP. Use when two components do the same job under different names, or when the user asks to merge similar objects.
---

# Merge TSUI components

## Decide

1. Keep one public name. Expose previous UIs as `variant` or boolean props.
2. Leave genuinely different jobs separate (range pickers, Search, SearchableMultiSelect).
3. Keep absorbed implementations internal when other components still need them.

## Change

1. Update the surviving component and `src/index.ts`. Stop exporting the removed public names.
2. Point remaining internal callers at the survivor or the internal helper.
3. Remove the old catalogue pages. Move examples onto the surviving page.
4. Add `PAGE_ALIASES` and search `keywords` for the old ids and names.
5. Make Usage match the combined Example.
6. Run `node scripts/generate-catalog-props.mjs`, `pnpm typecheck`, `pnpm test`, and `pnpm mcp:test`.
7. Verify the surviving page and each old hash alias in the playground.
