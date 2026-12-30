import { useRef } from "react";
import type { Dispatch, PointerEvent } from "react";
import type { CellPos } from "../../common/types";
import type { Action } from "../actions";
import * as Actions from "../actions";

// reads data-row/data-col from the nearest .cell
function findCell(target: EventTarget): CellPos | null {
  const el = (target as HTMLElement).closest<HTMLElement>(".cell");
  return el ? { row: +el.dataset.row!, col: +el.dataset.col! } : null;
}

export function useClickHandlers(dispatch: Dispatch<Action>) {
  const dragging = useRef(false);

  return {
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      const cell = findCell(e.target);
      if (!cell) return;
      dragging.current = true;
      dispatch({ type: Actions.SELECT, cell });
    },
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
      if (!dragging.current) return;
      const cell = findCell(e.target);
      if (cell) dispatch({ type: Actions.SELECT_EXTEND, cell });
    },
    onPointerUp: () => {
      dragging.current = false;
    },
    onDoubleClick: () => {
      console.log("double click");
      dispatch({ type: Actions.EDIT });
    },
  };
}
