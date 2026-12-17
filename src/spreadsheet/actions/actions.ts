import type { CellPos } from "../common/types";

export const SELECT = "select";
export const SELECT_EXTEND = "extend";
export const EDIT = "edit";
export const EDIT_COMMIT = "commit";

export type BaseAction<T extends string> = { type: T };

export type SelectAction = BaseAction<typeof SELECT> & {
  cell: CellPos;
};
export type ExtendSelectAction = BaseAction<typeof SELECT_EXTEND> & {
  cell: CellPos;
};
export type EditAction = BaseAction<typeof EDIT>;
export type CommitAction = BaseAction<typeof EDIT_COMMIT> & {
  value: string;
};

export type Action =
  SelectAction | ExtendSelectAction | EditAction | CommitAction;
