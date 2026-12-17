import { useLayoutEffect, useRef, useState } from "react";
import Cell from "./Cell";

type GridProps = {
  rowNum: number;
  colNum: number;
  rowOffsets: number[];
  colOffsets: number[];
  valueGetter: (row: number, col: number) => string;
  activeCell: { row: number; col: number } | null;
};

type Range = {
  firstRow: number;
  lastRow: number;
  firstCol: number;
  lastCol: number;
};

function indexAt(offsets: number[], val: number): number {
  let lo = 0;
  let hi = offsets.length - 2;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (offsets[mid] <= val) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

function Grid({
  rowNum,
  colNum,
  rowOffsets,
  colOffsets,
  valueGetter,
  activeCell,
}: GridProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState<Range>({
    firstRow: 0,
    lastRow: -1,
    firstCol: 0,
    lastCol: -1,
  });

  // update the grid (avoids the update if same range)
  const update = (el: HTMLElement) => {
    const next = {
      firstRow: indexAt(rowOffsets, el.scrollTop),
      lastRow: indexAt(rowOffsets, el.scrollTop + el.clientHeight),
      firstCol: indexAt(colOffsets, el.scrollLeft),
      lastCol: indexAt(colOffsets, el.scrollLeft + el.clientWidth),
    };
    setRange((prev) =>
      prev.firstRow === next.firstRow &&
      prev.lastRow === next.lastRow &&
      prev.firstCol === next.firstCol &&
      prev.lastCol === next.lastCol
        ? prev
        : next,
    );
  };

  // resize
  useLayoutEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(() => update(el));
    ro.observe(el);
    return () => ro.disconnect();
  });

  // for convinience
  const { firstRow, lastRow, firstCol, lastCol } = range;

  // arrays for render
  const rows = Array.from(
    { length: lastRow - firstRow + 1 },
    (_, i) => firstRow + i,
  );
  const cols = Array.from(
    { length: lastCol - firstCol + 1 },
    (_, i) => firstCol + i,
  );

  return (
    <div
      ref={ref}
      style={{ height: "100%", overflow: "auto" }}
      onScroll={(e) => update(e.currentTarget)}
    >
      <div
        style={{
          width: colOffsets[colNum],
          height: rowOffsets[rowNum],
        }}
      >
        <div
          style={{
            paddingTop: rowOffsets[firstRow],
            paddingLeft: colOffsets[firstCol],
          }}
        >
          {rows.map((r) => (
            <div
              key={r}
              style={{
                display: "flex",
                height: rowOffsets[r + 1] - rowOffsets[r],
              }}
            >
              {cols.map((c) => (
                <div
                  key={c}
                  style={{
                    width: colOffsets[c + 1] - colOffsets[c],
                    flexShrink: 0,
                  }}
                >
                  <Cell
                    row={r}
                    col={c}
                    value={valueGetter(r, c)}
                    isActive={activeCell?.row === r && activeCell?.col === c}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Grid;
