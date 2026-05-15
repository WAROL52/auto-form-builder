# Storybook Integration Guide

## What's been installed

✅ **Storybook 8.6.15** - Component documentation and development environment
✅ **Playwright Test** - Visual regression testing framework
✅ **Stories for all components** - Reui, AutoForm, and UI components

## How to use

### Development

Start Storybook in dev mode:

```bash
pnpm storybook
```

Storybook will be available at: **http://localhost:6006**

### Build

Build Storybook for production:

```bash
pnpm build-storybook
```

Output will be in: `storybook-static/`

### Visual Testing

Run visual regression tests (requires Storybook running):

```bash
pnpm test:visual
```

Update visual snapshots after intentional changes:

```bash
pnpm test:visual:update
```

Debug visual tests interactively:

```bash
pnpm test:visual:debug
```

## Project Structure

```
.storybook/
├── main.ts          # Storybook configuration
└── preview.ts       # Global preview settings

src/components/
├── reui/            # Reui components + stories
├── auto-form/       # AutoForm + field stories
└── ui/              # UI components + stories

e2e/
└── storybook-visual.spec.ts  # Playwright test suite

playwright.config.ts  # Playwright configuration
```

## Stories Available

### UI Components (src/components/ui/)
- Button (variants: default, primary, secondary, destructive, outline, ghost, link)
- Input (types: text, email, password, number)
- Badge (variants: default, secondary, destructive, outline)
- Card

### Reui Components (src/components/reui/)
- DateSelector (with and without initial date)
- Stepper (horizontal and vertical)
- NumberField (sizes: sm, default, lg; with step)
- PhoneInput (sizes: sm, default, lg; with various states)

### AutoForm Components (src/components/auto-form/)
- AutoForm (simple and complex schemas)
- StringField (required, with constraints)
- NumberField (with min/max)
- BooleanField (checked/unchecked)
- DateField
- EnumField (with various options)

## CI/CD Integration

Add to your CI pipeline:

```bash
# Build Storybook
pnpm build-storybook

# Run visual tests
pnpm test:visual
```

For updating snapshots in CI:

```bash
pnpm test:visual:update
```

## Configuration Files

### playwright.config.ts
- Base URL: `http://localhost:6006`
- Reports: HTML (in `playwright-report/`)
- Browsers: Chromium, Firefox, WebKit
- Auto-starts Storybook before tests

### .storybook/main.ts
- Loads stories from `src/**/*.stories.tsx`
- Enabled addons: links, essentials
- Autodocs enabled for all components

### .storybook/preview.ts
- Global styles import (Tailwind)
- Default layout: centered
- Controls for color and date props

## Adding New Stories

Create a `.stories.tsx` file next to your component:

```typescript
import type { Meta, StoryObj } from "@storybook/react";
import { MyComponent } from "./my-component";

const meta = {
  title: "Components/Category/MyComponent",
  component: MyComponent,
  tags: ["autodocs"],
} satisfies Meta<typeof MyComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    prop1: "value",
  },
};
```

## Troubleshooting

### Storybook won't start
1. Check Node.js version (v16+)
2. Run `pnpm install` to ensure deps are correct
3. Check `debug-storybook.log` for details

### Tests fail to connect
1. Ensure Storybook is running on port 6006
2. Check `playwright.config.ts` baseURL setting
3. Verify test files in `e2e/` directory

### Snapshots differ unexpectedly
1. Review actual changes in the test report
2. If changes are intentional, run `pnpm test:visual:update`
3. Commit snapshot changes to git
