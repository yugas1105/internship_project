import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import MainStore from "./reduxwork/MainStore.jsx";
import persistStore from "redux-persist/es/persistStore";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import "./index.css";
import App from "./App.jsx";
import { AlertProvider } from "./components/CustomAlert.jsx";
import { CssBaseline, ThemeProvider } from "@mui/material";
import theme from "./utils/theme.jsx";

let persistor = persistStore(MainStore);
const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Provider store={MainStore}>
          <PersistGate loading={null} persistor={persistor}>
            <AlertProvider>
              <ThemeProvider theme={theme}>
                <CssBaseline /> {/* Resets CSS for consistent styling */}
                <App />
              </ThemeProvider>
            </AlertProvider>
          </PersistGate>
        </Provider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
);
