import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/reset.css";
import "./styles/tokens.css";
import "./styles/globals.css";

import { BrowserRouter } from "react-router-dom";
import { persistor, store } from "./app/store.js";
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate
        persistor={persistor}
        loading={<p className="app-loading">Loading Pressa....</p>}
      >
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </PersistGate>
    </Provider>
  </StrictMode>,
);
