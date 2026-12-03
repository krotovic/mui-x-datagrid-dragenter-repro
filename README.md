# DataGridPro stops propagation of every `dragenter`

Reported in [mui/mui-x#24402](https://github.com/mui/mui-x/issues/24402).

Minimal reproduction for a MUI X DataGridPro issue: column reordering calls `stopPropagation()` on every
`dragenter` over a cell or column header, even when no column is being dragged
(`handleDragEnter` in `useGridColumnReorder`). A `dragenter` listener on `window` in the bubble phase therefore
never sees a drag that enters the browser window over the grid. Libraries that detect drags coming from outside
the page this way (for example `@atlaskit/pragmatic-drag-and-drop`'s external adapter, or drop zones for OS files)
ignore such drags.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/krotovic/mui-x-datagrid-dragenter-repro)

## Steps

1. `npm install && npm run dev` (or open in StackBlitz above, then open the preview in its own tab).
2. Drag a file from your desktop, or a link/text from another browser tab, into the window so that the pointer
   enters directly over a grid cell.
3. Compare with entering over the empty area below the grid, and with `disableColumnReorder` checked.

**Expected:** the entry is logged in both the capture and the bubble phase.
**Actual:** an entry over a grid cell or header is logged only in the capture phase.

Versions: `@mui/x-data-grid-pro` 9.19.0, React 19.
