import { PersistGate } from "redux-persist/integration/react";
import { NuqsAdapter } from "nuqs/adapters/react-router/v6";
import { Provider as ReduxProvider } from "react-redux";
import { Provider as UrqlProvider } from "urql";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { SessionProvider } from "./session/SessionProvider.tsx";
import { StarField } from "./components/StarField.tsx";
import { persistor, store } from "./state/store.ts";
import "./index.css";
import { client } from "./client/client.ts";
import App from "./App.tsx";

const element = document.querySelector("#root");

if (!element) {
  throw new Error("Root element not found");
}

createRoot(element).render(
  <StrictMode>
    <ReduxProvider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <UrqlProvider value={client}>
          <SessionProvider>
            <NuqsAdapter>
              <div aria-hidden className="animate-bg-layer backdrop-blur-3xl">
                <div aria-hidden className="bg-blob bg-blob-a" />
                <div aria-hidden className="bg-blob bg-blob-b" />
                <div aria-hidden className="bg-blob bg-blob-c" />
                <div aria-hidden className="bg-blob bg-blob-d" />

                <StarField className="opacity-3" />
                <StarField className="opacity-15" reducedStarCount />
              </div>

              <main className="min-h-screen w-full px-4 sm:px-6 lg:px-8 py-8">
                <div className="relative container flex flex-col gap-8 max-w-5xl mx-auto">
                  <App />
                </div>
              </main>
            </NuqsAdapter>
          </SessionProvider>
        </UrqlProvider>
      </PersistGate>
    </ReduxProvider>
  </StrictMode>
);
