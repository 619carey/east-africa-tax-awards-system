import { AppRouter } from "./routes";
import "./App.css";
import { HeroUIProvider } from "@heroui/react";

function App() {
  return (
    <HeroUIProvider>
      <div className="min-h-screen bg-background">
        <AppRouter />
      </div>
    </HeroUIProvider>
  );
}

export default App;
