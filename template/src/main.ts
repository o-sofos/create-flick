import { flick } from "@flick/core";
import { div, h1, p, button } from "@flick/elements";

// Simple counter example
let count = 0;

const Counter = () => {
  return div(
    { class: "container", style: "text-align: center; padding: 2rem;" },
    h1({ style: "color: #646cff;" }, "Welcome to Flick! 🚀"),
    p(
      { style: "font-size: 1.2rem; margin: 2rem 0;" },
      "Edit src/main.ts to get started"
    ),
    button(
      {
        onclick: () => {
          count++;
          render();
        },
        style:
          "font-size: 1rem; padding: 0.5rem 1rem; cursor: pointer; border-radius: 4px; border: 1px solid #646cff; background: #646cff; color: white;",
      },
      `Count: ${count}`
    )
  );
};

const render = () => {
  flick("#app", Counter());
};

render();
