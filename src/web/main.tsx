import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import "./index.css";
import { Provider } from "urql";
import { client } from "./client/client.ts";
import App from "./pages/Page.tsx";

// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
createRoot(document.querySelector("#root")!).render(
  <StrictMode>
    <Provider value={client}>
      <App />
    </Provider>
  </StrictMode>
);
