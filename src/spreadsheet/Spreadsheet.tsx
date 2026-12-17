import { useCallback, useState } from "react";
import type { PointerEvent } from "react";
import Grid from "./Grid";
import Cell from "./Cell";
import type { usePointer } from "./actions/hooks/usePointer";

const ROWS = 1000;
const COLS = 50;
const rowOffsets = Array.from({ length: ROWS + 1 }, (_, i) => i * 24);
const colOffsets = Array.from({ length: COLS + 1 }, (_, i) => i * 100);

function Spreadsheet() {
  const [active, setActive] = useState<{
    row: number;
    col: number;
  } | null>(null);

  // same function until active changes
  const renderCell = useCallback(
    (r: number, c: number) => (
      <Cell
        row={r}
        col={c}
        value={`${r}:${c}`}
        isActive={active?.row === r && active?.col === c}
      />
    ),
    [active],
  );

  const findCell = (e: PointerEvent) => {
    return (e.target as HTMLElement).closest<HTMLElement>(".cell");
  };
  const onPointerDown = (target: PointerEvent<HTMLDivElement>) => {
    const cell = findCell(target);
    if (!cell) {
      console.log("NULL");
      return;
    }
    const row = +cell.dataset.row!;
    const col = +cell.dataset.col!;
    if (row == (active?.row ?? -1) && col == (active?.col ?? -1)) {
      console.log("double click");
      return;
    }
    if (cell) {
      console.log("just click");
      setActive({ row: row, col: col });
    }
  };

  return (
    <div
      className="container"
      //onClick={(e) => {
      //  const el = (e.target as HTMLElement).closest<HTMLElement>(".cell");
      //  if (el) setActive({ row: +el.dataset.row!, col: +el.dataset.col! });
      //}}
    >
      <Grid
        rowNum={ROWS}
        colNum={COLS}
        rowOffsets={rowOffsets}
        colOffsets={colOffsets}
        renderCell={renderCell}
      />
    </div>
  );
}

export default Spreadsheet;
