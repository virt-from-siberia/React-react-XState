"use client";

import { useMachine } from "@xstate/react";
import { todosAppMachine, EVENTS } from "./machines/toyoAppMachine";

export default function Home() {
  const [state, send] = useMachine(todosAppMachine);

  return (
    <div>
      {JSON.stringify(state.value)}
      <hr />
      <button
        onClick={() =>
          send({
            type: EVENTS.TODOS_LOADED,
            todos: ["Todo 1", "Todo 2", "Todo 3"],
          })
        }
      >
        Todos loaded
      </button>
      <hr />
      <button
        onClick={() =>
          send({
            type: EVENTS.LOADING_TODOS_FAILED,
            errorMessage: "Error loading todos",
          })
        }
      >
        Loading todos failed
      </button>
    </div>
  );
}
