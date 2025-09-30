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
      <div className="min-h-screen w-full px-4 sm:px-6 lg:px-8 bg-zinc-50 py-8 dark:bg-zinc-900">
        <div className="container max-w-3xl mx-auto">
          <App />
        </div>
      </div>
    </Provider>
  </StrictMode>
);
