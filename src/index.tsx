import React from "react";
import {createRoot} from "react-dom/client";
import App from "./components/App";
import "./App.css";
import "@skedwards88/shared-components/src/styles/Install.css";
import {MetadataContextProvider} from "@skedwards88/shared-components/src/components/MetadataContextProvider";
import {tryClearStateAndReload} from "@skedwards88/shared-components/src/logic/tryClearStateAndReload";
import {SAVED_STATE_KEY} from "./logic/init";

if (process.env["NODE_ENV"] !== "development" && "serviceWorker" in navigator) {
  const path = "/service-worker.js";
  const scope = "";
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register(path, {scope})
      .then((registration) => {
        // eslint-disable-next-line no-console
        console.log("SW registered: ", registration);
      })
      .catch((registrationError: unknown) => {
        console.warn("SW registration failed: ", registrationError);
      });
  });
}

const container = document.getElementById("root");

if (!container) {
  throw new Error("Root element #root not found");
}

const root = createRoot(container, {
  onUncaughtError: (error) => {
    tryClearStateAndReload({
      error,
      savedStateKeys: [SAVED_STATE_KEY],
      recoveredKey: "dragonHeroRecovered",
    });
  },
});

root.render(
  <React.StrictMode>
    <MetadataContextProvider>
      <App />
    </MetadataContextProvider>
  </React.StrictMode>,
);
