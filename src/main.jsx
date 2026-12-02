import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import App from "./App.jsx";
import DefaultStyles from "./Stores/DefaultStyles.jsx";
import ProvideData from "./Contex/ContextData.jsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ProvideData>
        <DefaultStyles>
          <App />
        </DefaultStyles>
      </ProvideData>
    </QueryClientProvider>
  </StrictMode>,
);
