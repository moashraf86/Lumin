---
name: shadcn-base-vega
description: Use when adding shadcn/ui components, editing `components/ui/**`, or wiring AI Elements in this project. Covers the actual config in `components.json` (base-vega / mist / phosphor — not the classic new-york / neutral default), `@base-ui/react` primitives, and Tailwind v4 CSS variables. Load before running `pnpm dlx shadcn@latest add` or editing a component file.
---

# shadcn/ui in Lumin — `base-vega` style

> **Note:** The plan called for `new-york` / `neutral`, but `shadcn@latest` (v4.13) ships with `base-vega` / `mist` / `phosphor` defaults. This skill targets what is actually installed in `components.json`.

## `components.json` snapshot

```json
{
  "style": "base-vega",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "app/globals.css",
    "baseColor": "mist",
    "cssVariables": true
  },
  "iconLibrary": "phosphor",
  "rtl": true,
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  }
}
```

## Key differences from "classic" shadcn

| Aspect | base-vega (Lumin) | new-york (plan said) |
|---|---|---|
| Primitive library | `@base-ui/react` (Base UI) | `@radix-ui/*` (Radix) |
| Icons | `@phosphor-icons/react` | `lucide-react` |
| Style tokens | `--color-*` via CSS vars | same |
| `cn` helper | `clsx` + `tailwind-merge` | same |

**Implication:** when reading examples online, many are Radix-based. Translate to Base UI equivalents:
- `Dialog` → `Dialog` (Base UI export, slightly different API)
- `Popover` → `Popover` (Base UI)
- `DropdownMenu` → `Menu` (Base UI)
- `Select` → `Select` (Base UI)
- `Tooltip` → `Tooltip` (Base UI)

Check `node_modules/@base-ui/react/` for the exact API. Run `pnpm dlx shadcn@latest add <name>` to get the Lumin-flavoured version of any primitive — never copy from the web.

## Add a primitive

```bash
pnpm dlx shadcn@latest add <name>
```

Examples already in plan: `button input card scroll-area sheet dialog dropdown-menu separator avatar tooltip badge skeleton sonner`.

**Do not hand-edit** files in `components/ui/`. To update, re-run the add command with `--overwrite`.

## Icon usage

```tsx
import { ChatCircle, Gear, Sun, Moon } from '@phosphor-icons/react'

<ChatCircle size={20} weight="duotone" />
```

`@phosphor-icons/react` supports `weight`: `thin | light | regular | bold | fill | duotone`. Default to `regular`; use `duotone` for filled brand marks (logo), `bold` for active states.

## Theming — CSS variables only

All theme tokens are CSS variables defined in `app/globals.css` (Tailwind v4 `@theme` directive). Use them via `cn` + Tailwind classes:

```tsx
<button className="bg-background text-foreground hover:bg-accent" />
```

**Never** use inline `style={{ color: '#7c3aed' }}` for theme tokens. Always go through the variable.

## Lumin brand accent (override later)

The plan calls for a violet→cyan gradient (`#7c3aed` → `#06b6d4`). To add:
1. Add `--color-brand-from: #7c3aed` and `--color-brand-to: #06b6d4` to `app/globals.css` under `@theme`.
2. Apply via `bg-gradient-to-r from-[var(--color-brand-from)] to-[var(--color-brand-to)]`.
3. Or, simpler: `bg-[linear-gradient(90deg,#7c3aed,#06b6d4)]`.

## `cn()` helper — `lib/utils.ts`

```ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

Use everywhere class composition happens. The `tailwind-merge` step dedupes conflicting utilities (`px-2 px-4` → `px-4`).

## RTL support

`components.json` has `rtl: true`. Components should be directional-safe:
- Use `ms-2` / `me-2` (margin-start / margin-end), not `ml-2` / `mr-2`.
- Use `ps-2` / `pe-2`, not `pl-2` / `pr-2`.
- Use `start-0` / `end-0`, not `left-0` / `right-0`.

## AI Elements (companion registry)

```bash
pnpm dlx ai-elements@latest add <name>
```

Renders into `components/ai-elements/`. **Do not hand-edit.** Re-run the add command to update. The full list Lumin plans to install:

`conversation message prompt-input suggestion model-selector sources reasoning tool task plan attachments chain-of-thought queue shimmer checkpoint confirmation context inline-citation code-block terminal`

## Common recipes

**Add a button with icon**
```tsx
import { Button } from '@/components/ui/button'
import { PaperPlaneTilt } from '@phosphor-icons/react'

<Button size="icon"><PaperPlaneTilt /></Button>
```

**Dark mode toggle** (Sonner + next-themes)
```tsx
'use client'
import { useTheme } from 'next-themes'
import { Moon, Sun } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      {resolvedTheme === 'dark' ? <Sun /> : <Moon />}
    </Button>
  )
}
```

## Quick checklist before opening a PR

- [ ] No hand-edits in `components/ui/` or `components/ai-elements/`
- [ ] Icons imported from `@phosphor-icons/react`, not `lucide-react`
- [ ] Directional utilities are `ms/me/ps/pe/start/end`, not `ml/mr/pl/pr/left/right`
- [ ] Theme tokens via CSS variables, not inline styles
- [ ] `cn()` used for all class composition
