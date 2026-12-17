import { useRef } from "react";
import type { Dispatch, PointerEvent } from "react";
import type { CellPos } from "../../common/types";
import type { Action } from "../actions";
import * as Actions from "../actions";

// reads data-row/data-col from the nearest .cell
function cellAt(target: EventTarget): CellPos | null {
  const el = (target as HTMLElement).closest<HTMLElement>(".cell");
  return el ? { row: +el.dataset.row!, col: +el.dataset.col! } : null;
}

export function usePointer(dispatch: Dispatch<Action>) {
  const dragging = useRef(false);

  return {
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      const cell = cellAt(e.target);
      if (!cell) return;
      dragging.current = true;
      dispatch({ type: Actions.SELECT, cell });
    },
    //const cell = findCell(target);
    //if (!cell) {
    //  console.log("NULL");
    //  return;
    //}
    //const row = +cell.dataset.row!;
    //const col = +cell.dataset.col!;
    //if (row == (active?.row ?? -1) && col == (active?.col ?? -1)) {
    //  console.log("double click");
    //  return;
    //}
    //if (cell) {
    //  console.log("just click");
    //  setActive({ row: row, col: col });
    //}
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
      if (!dragging.current) return;
      const cell = cellAt(e.target);
      if (cell) dispatch({ type: Actions.SELECT_EXTEND, cell });
    },
    onPointerUp: () => {
      dragging.current = false;
    },
    onDoubleClick: () => dispatch({ type: Actions.EDIT }),
  };
}
