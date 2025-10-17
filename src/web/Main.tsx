import { PersistGate } from "redux-persist/integration/react";
import { Provider as ReduxProvider } from "react-redux";
import { NuqsAdapter } from "nuqs/adapters/react";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { Provider } from "urql";
import { persistor, store } from "./store.ts";
import "./index.css";
import { client } from "./client/client.ts";
import App from "./pages/App.tsx";

document.documentElement.classList.remove("dark");

// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
const element = document.querySelector("#root")!;

createRoot(element).render(
  <StrictMode>
    <ReduxProvider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Provider value={client}>
          <NuqsAdapter>
            <div className="min-h-screen w-full px-4 sm:px-6 lg:px-8 bg-amber-50 py-8">
              <div className="container max-w-3xl mx-auto">
                <App />
              </div>
            </div>
          </NuqsAdapter>
        </Provider>
      </PersistGate>
    </ReduxProvider>
  </StrictMode>
);
