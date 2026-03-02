import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Toaster } from "sonner";

import { Clientes } from "./Pages/Clientes";
import { Produtos } from "./Pages/Produtos";
import Fornecedores from "./Pages/Fornecedores";
import { Vendas } from "./Pages/Vendas";

export default function App() {
  return (
    <BrowserRouter>
      <Toaster richColors />

      <nav className="bg-green-800 p-4 text-white flex gap-6">
        <Link to="/" className="hover:underline">
          Clientes
        </Link>

        <Link to="/produtos" className="hover:underline">
          Produtos/Estoque
        </Link>

        <Link to="/fornecedores" className="hover:underline">
          Fornecedores
        </Link>

        <Link to="/vendas" className="hover:underline">
          Vendas/Financeiro
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Clientes />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/fornecedores" element={<Fornecedores />} />
        <Route path="/vendas" element={<Vendas />} />
      </Routes>
    </BrowserRouter>
  );
}
