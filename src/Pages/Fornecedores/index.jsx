import { useState } from "react";
import FormFornecedor from "./FormFornecedor";

function Fornecedores() {
  const [fornecedores, setFornecedores] = useState([]);

  function adicionarFornecedor(fornecedor) {
    setFornecedores((prev) => [...prev, fornecedor]);
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Cadastro de Fornecedores</h1>

      <FormFornecedor onAdicionar={adicionarFornecedor} />

      <h2 className="text-xl font-semibold mt-6">Lista de Fornecedores</h2>

      {fornecedores.length === 0 ? (
        <p className="text-gray-500 mt-2">Nenhum fornecedor cadastrado.</p>
      ) : (
        <ul className="mt-2 space-y-2">
          {fornecedores.map((f) => (
            <li key={f.id} className="border p-2 rounded">
              <strong>ID:</strong> {f.id} <br />
              <strong>Nome:</strong> {f.nome} <br />
              <strong>Região:</strong> {f.regiao}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Fornecedores;
