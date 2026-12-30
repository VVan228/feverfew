import { useCallback, useReducer } from "react";
import Grid from "./Grid";
import Cell from "./Cell";
import { reducer, initState } from "./actions/reducer";
import { useClickHandlers } from "./actions/hooks/useClickHandlers";

const ROWS = 1000;
const COLS = 50;
const rowOffsets = Array.from({ length: ROWS + 1 }, (_, i) => i * 24);
const colOffsets = Array.from({ length: COLS + 1 }, (_, i) => i * 100);

function Spreadsheet() {
  const [state, dispatch] = useReducer(reducer, initState);
  const clickHandlers = useClickHandlers(dispatch);

  // same function until active changes
  const renderCell = useCallback(
    (r: number, c: number) => (
      <Cell
        row={r}
        col={c}
        value={`${r}:${c}`}
        isActive={state.active?.row === r && state.active?.col === c}
      />
    ),
    [state.active],
  );

  return (
    <div className="container" {...clickHandlers}>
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
