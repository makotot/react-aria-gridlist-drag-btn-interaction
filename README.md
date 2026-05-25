# react-aria-gridlist-drag-btn-interaction

Minimal reproduction of [adobe/react-spectrum#5279](https://github.com/adobe/react-spectrum/issues/5279).

## Issue

When using `GridList` with drag-and-drop, `pointer-events: none` is forced on the `Button slot="drag"` element. This prevents mouse interactions from reaching the button, so a `Tooltip` wrapped around the drag button never appears on hover — even though keyboard focus correctly triggers the tooltip.

```tsx
<TooltipTrigger>
  {/* pointer-events: none is forced on this slot */}
  <Button slot="drag">⠿</Button>
  <Tooltip>Drag to reorder</Tooltip>
</TooltipTrigger>
```

- Mouse hover → Tooltip does not appear
- Keyboard focus → Tooltip appears correctly

## Run

```bash
pnpm install
pnpm dev
```
