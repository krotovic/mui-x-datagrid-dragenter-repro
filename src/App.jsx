import { useEffect, useState } from 'react';
import { DataGridPro } from '@mui/x-data-grid-pro';

const rows = Array.from({ length: 8 }, (_, index) => ({ id: index + 1, name: `Row ${index + 1}`, value: index * 10 }));
const columns = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'name', headerName: 'Name', width: 200 },
  { field: 'value', headerName: 'Value', width: 120 },
];

function describe(target) {
  if (!(target instanceof Element)) return String(target);

  return target.closest('.MuiDataGrid-cell, .MuiDataGrid-columnHeader') ? 'a grid cell/header' : `<${target.tagName.toLowerCase()}>`;
}

export default function App() {
  const [log, setLog] = useState([]);
  const [disableColumnReorder, setDisableColumnReorder] = useState(false);

  useEffect(() => {
    const add = (line) => setLog((current) => [`${new Date().toLocaleTimeString()}  ${line}`, ...current].slice(0, 30));

    // A drag entering the window from outside (OS file, another tab) is a dragenter with no relatedTarget.
    // Libraries such as @atlaskit/pragmatic-drag-and-drop listen for it on window in the bubble phase.
    const onCapture = (event) => {
      if (event.relatedTarget === null) add(`capture phase: drag entered the window over ${describe(event.target)}`);
    };
    const onBubble = (event) => {
      if (event.relatedTarget === null) add(`bubble phase: drag entered the window over ${describe(event.target)}`);
    };
    const onDragOver = (event) => event.preventDefault();
    const onDrop = (event) => event.preventDefault();

    window.addEventListener('dragenter', onCapture, { capture: true });
    window.addEventListener('dragenter', onBubble);
    window.addEventListener('dragover', onDragOver);
    window.addEventListener('drop', onDrop);

    return () => {
      window.removeEventListener('dragenter', onCapture, { capture: true });
      window.removeEventListener('dragenter', onBubble);
      window.removeEventListener('dragover', onDragOver);
      window.removeEventListener('drop', onDrop);
    };
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 16, display: 'grid', gap: 16, maxWidth: 900 }}>
      <div>
        <h3 style={{ margin: 0 }}>DataGridPro stops propagation of every dragenter</h3>
        <p>
          Drag a file from your desktop, or a link/text from another browser tab, into this window so that the
          pointer <b>enters the window directly over a grid cell</b>. Then try entering over the empty area below.
        </p>
        <p>
          Expected: every entry is logged twice, in the capture and in the bubble phase. Actual: an entry over a grid
          cell or header is logged only in the capture phase; the bubble-phase listener on <code>window</code> never
          sees it.
        </p>
        <label>
          <input
            type="checkbox"
            checked={disableColumnReorder}
            onChange={(event) => setDisableColumnReorder(event.target.checked)}
          />{' '}
          <code>disableColumnReorder</code> (the bubble phase then sees every entry)
        </label>
      </div>
      <div style={{ height: 360 }}>
        <DataGridPro rows={rows} columns={columns} disableColumnReorder={disableColumnReorder} />
      </div>
      <div style={{ height: 80, border: '2px dashed #aaa', display: 'grid', placeItems: 'center', color: '#666' }}>
        empty area outside the grid
      </div>
      <pre style={{ background: '#f5f5f5', padding: 8, minHeight: 120, margin: 0 }}>{log.join('\n') || 'No drag yet.'}</pre>
    </div>
  );
}
