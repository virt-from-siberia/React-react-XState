import { setup } from "xstate";

export const STATES = {
  LOADING_TODOS: "Loading Todos",
  TODOS_LOADED: "Todos loaded",
  ERROR_LOADING_TODOS: "Error loading todos",
} as const;

export const EVENTS = {
  TODOS_LOADED: "Todos loaded",
  LOADING_TODOS_FAILED: "Loading todos failed",
} as const;

export const ACTIONS = {
  CONSOLE_LOG_TODOS: "consoleLogTodos",
} as const;

export type TodosAppEvents =
  | { type: typeof EVENTS.TODOS_LOADED; todos: string[] }
  | { type: typeof EVENTS.LOADING_TODOS_FAILED; errorMessage: string };

export const todosAppMachine = setup({
  //   types: {} as {
  //     events: TodosAppEvents;
  //   },
  actions: {
    [ACTIONS.CONSOLE_LOG_TODOS]: ({ context, event }) => {
      console.log("Action triggered!");
      console.log("Context:", context);
      console.log("Event:", event);
      alert("Action triggered! Check console for details");
      alert(JSON.stringify(event?.todos));
    },
  },
}).createMachine({
  /** @xstate-layout N4IgpgJg5mDOIC5gF8A0IB2B7CdGgBcsACCEgWwEMBjACwEsMx8QAHLWeg+rDFgD0QBGAEwA6EQE4pANgAcAdgAskgKwBmJevWT0AT2FCxCgAyn1o1SaUzVMmUORPkQA */
  id: "to do machine",
  initial: STATES.LOADING_TODOS,
  states: {
    [STATES.LOADING_TODOS]: {
      on: {
        [EVENTS.TODOS_LOADED]: {
          target: STATES.TODOS_LOADED,
          actions: ACTIONS.CONSOLE_LOG_TODOS,
        },
        [EVENTS.LOADING_TODOS_FAILED]: {
          target: STATES.ERROR_LOADING_TODOS,
        },
      },
    },
    [STATES.TODOS_LOADED]: {
      on: {
        [EVENTS.LOADING_TODOS_FAILED]: {
          target: STATES.ERROR_LOADING_TODOS,
        },
      },
    },
    [STATES.ERROR_LOADING_TODOS]: {
      on: {
        [EVENTS.TODOS_LOADED]: {
          target: STATES.TODOS_LOADED,
          actions: ACTIONS.CONSOLE_LOG_TODOS,
        },
      },
    },
  },
});
