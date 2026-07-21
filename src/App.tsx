import { HashRouter, Route, Routes } from "react-router-dom";
import { StoreProvider } from "./context/StoreContext";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./pages/Dashboard";
import { Products } from "./pages/Products";
import { Categories } from "./pages/Categories";

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <div className="flex min-h-screen bg-neutral-50">
          <Sidebar />
          <main className="min-w-0 flex-1">
            <div className="mx-auto max-w-6xl px-8 py-8">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/products" element={<Products />} />
                <Route path="/categories" element={<Categories />} />
              </Routes>
            </div>
          </main>
        </div>
      </HashRouter>
    </StoreProvider>
  );
}
