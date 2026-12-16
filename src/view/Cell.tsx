type CellProps = {
  row: number;
  col: number;
  value: string;
  isActive?: boolean;
};

function Cell({ row, col, value, isActive = false }: CellProps) {
  return (
    <div
      className={isActive ? "cell active" : "cell"}
      data-row={row}
      data-col={col}
    >
      {value}
    </div>
  );
}

// import { memo } from "react";
// export default memo(Cell);
export default Cell;
