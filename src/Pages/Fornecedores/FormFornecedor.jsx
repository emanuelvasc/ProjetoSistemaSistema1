import { useState } from "react";
import { toast } from "sonner";

function FormFornecedor({ onAdicionar }) {
  const [id, setId] = useState("");
  const [nome, setNome] = useState("");
  const [regiao, setRegiao] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!id || !nome || !regiao) {
      toast.error("Preencha todos os campos");
      return;
    }

    const novoFornecedor = {
      id,
      nome,
      regiao,
    };

    try {
      onAdicionar(novoFornecedor);

      toast.success("Fornecedor salvo com sucesso!");

      // limpa o formulário
      setId("");
      setNome("");
      setRegiao("");
    } catch (error) {
      toast.error("Erro ao salvar fornecedor");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="ID do fornecedor"
        value={id}
        onChange={(e) => setId(e.target.value)}
        className="border p-2 w-full"
      />

      <input
        type="text"
        placeholder="Nome do fornecedor"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        className="border p-2 w-full"
      />

      <input
        type="text"
        placeholder="Região"
        value={regiao}
        onChange={(e) => setRegiao(e.target.value)}
        className="border p-2 w-full"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Salvar Fornecedor
      </button>
    </form>
  );
}

export default FormFornecedor;
