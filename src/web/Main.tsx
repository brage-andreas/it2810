import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NuqsAdapter } from "nuqs/adapters/react";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { Provider } from "urql";
import { client } from "./client/client.ts";
import "./index.css";
import App from "./pages/App.tsx";

const queryClient = new QueryClient();

// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
createRoot(document.querySelector("#root")!).render(
  <StrictMode>
    <Provider value={client}>
      <QueryClientProvider client={queryClient}>
        <NuqsAdapter>
          <div className="min-h-screen w-full px-4 sm:px-6 lg:px-8 bg-zinc-50 py-8 dark:bg-zinc-900">
            <div className="container max-w-3xl mx-auto">
              <App />
            </div>
          </div>
        </NuqsAdapter>
      </QueryClientProvider>
    </Provider>
  </StrictMode>
);
