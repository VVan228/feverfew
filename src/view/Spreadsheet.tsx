import { useState } from "react";
import Grid from "./Grid";

const ROWS = 1000;
const COLS = 50;
const rowOffsets = Array.from({ length: ROWS + 1 }, (_, i) => i * 24);
const colOffsets = Array.from({ length: COLS + 1 }, (_, i) => i * 100);

function Spreadsheet() {
  const [active, setActive] = useState<{ row: number; col: number } | null>(
    null,
  );

  return (
    <div
      style={{ height: "100%" }}
      onClick={(e) => {
        const el = (e.target as HTMLElement).closest<HTMLElement>(".cell");
        if (el) setActive({ row: +el.dataset.row!, col: +el.dataset.col! });
      }}
    >
      <Grid
        rowNum={ROWS}
        colNum={COLS}
        rowOffsets={rowOffsets}
        colOffsets={colOffsets}
        valueGetter={(r, c) => `${r}:${c}`}
        activeCell={active}
      />
    </div>
  );
}

export default Spreadsheet;
