import { createMachine } from "xstate";

export const myFirstMachine = createMachine({
  /** @xstate-layout N4IgpgJg5mDOIC5QFsCeAxAlgJ1gFwFkBDAYwAtMA7MAOkoHs8AJegNzG0gGICB5AVQDKAUV4A1YQCUA2gAYAuolAAHerEx5M9SkpAAPRAFoArMZoAmAGznjAdgDMARmMAWe8dmyAnABoQqI3NZcxp7W0snRy97FyjHR0sAX0S-NCxcQlIKahoyNg5uPiFhAH0AGWEAQQk5RSQQVXVNbV0DBBMzKxsHZzcPbz8A9qCQsIj46NiveKTkvwYIOF00nHxiciowXUaNLR16tsNHWXsLazsnV3dZR0HAgA4vGlN7hMsJr0tguZAVjPXsrQGMx8pwINs1LsWgcjI5Tl0Lr1rt57Hd2o5zI5QnD7kE7F57l9LLYfn81llNrlQZAIU09q0jDELOYYsdLF5vC4bGijmYObJbMYIkFHLZzOYvOZkskgA */
  id: "myFirstMachine",
  initial: "notHovered",
  states: {
    notHovered: {
      on: {
        MOUSEOVER: {
          target: "hovered",
        },
      },
    },
    hovered: {
      on: {
        MOUSE_LEAVE: {
          target: "notHovered",
        },
      },
    },
  },
});
