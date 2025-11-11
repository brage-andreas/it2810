import { PersistGate } from "redux-persist/integration/react";
import { Provider as ReduxProvider } from "react-redux";
import { NuqsAdapter } from "nuqs/adapters/react";
import { Provider as UrqlProvider } from "urql";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { SessionProvider } from "./session/SessionProvider.tsx";
import "./index.css";
import { Heading } from "./components/catalyst-ui/Heading.tsx";
import { Text } from "./components/catalyst-ui/Text.tsx";
import { persistor, store } from "./store.ts";
import { client } from "./client/client.ts";
import App from "./pages/App.tsx";

// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
const element = document.querySelector("#root")!;

createRoot(element).render(
  <StrictMode>
    <ReduxProvider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <UrqlProvider value={client}>
          <SessionProvider>
            <NuqsAdapter>
              <div aria-hidden className="animate-bg-layer backdrop-blur-3xl">
                <div className="bg-blob bg-blob-a" />
                <div className="bg-blob bg-blob-b" />
              </div>

              <div className="relative min-h-screen w-full px-4 sm:px-6 lg:px-8 py-8">
                <div className="container flex flex-col gap-8 max-w-3xl mx-auto">
                  <nav className="flex flex-row gap-4 items-center">
                    <img alt="R☆YS Logo" className="w-18 h-18 rounded-md" src="rays.png" />

                    <div className="flex flex-col gap-0">
                      <Heading className="dark:text-[#f6e0bb] text-4xl font-bold" level={1}>
                        RAYS
                      </Heading>
                      <Text className="dark:text-[#ecab3d] font-normal font-lacquer">Rate your songs</Text>
                    </div>
                  </nav>

                  <App />

                  <footer className="flex flex-row gap-4 mt-16 mb-4">
                    <img alt="R☆YS Logo" className="w-12 h-12 rounded-md" src="rays.png" />

                    <div className="flex flex-col gap-0">
                      <Text>R☆YS</Text>
                      <Text>Est. {new Date().getFullYear()}. No rights reserved.</Text>
                    </div>
                  </footer>
                </div>
              </div>
            </NuqsAdapter>
          </SessionProvider>
        </UrqlProvider>
      </PersistGate>
    </ReduxProvider>
  </StrictMode>
);
