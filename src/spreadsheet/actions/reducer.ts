import type { State } from "../common/types";
import { type Action } from "./actions";
import * as Actions from "./actions";

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case Actions.SELECT:
      return {
        ...state,
        active: action.cell,
      };

    default:
      return state;
  }
}
