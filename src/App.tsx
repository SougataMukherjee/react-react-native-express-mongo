import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";
import { HelmetProvider } from "react-helmet-async";
import "./App.css";

function App() {
  return (
    <HelmetProvider>
      <section className="margin">
        <Navbar />
        <AppRoutes />
      </section>
    </HelmetProvider>
  );
}

export default App;
