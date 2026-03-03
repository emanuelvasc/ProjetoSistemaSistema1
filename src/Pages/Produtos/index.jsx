import { useEffect, useState } from "react";
import axios from "axios";

export function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    async function carregarProdutos() {
      try {
        const response = await axios.get("http://localhost:3000/produtos");

        console.log("Dados recebidos:", response.data);
        setProdutos(response.data);
      } catch (error) {
        console.error("Erro real:", error);
        setErro(true);
      } finally {
        setLoading(false);
      }
    }

    carregarProdutos();
  }, []);

  if (loading) {
    return (
      <div className="p-8 text-gray-500 italic">Carregando estoque...</div>
    );
  }

  if (erro) {
    return (
      <div className="p-8 text-red-600 font-semibold">
        Erro ao carregar produtos. Verifique a API.
      </div>
    );
  }

  if (produtos.length === 0) {
    return (
      <div className="p-8 text-gray-600">
        Nenhum produto cadastrado no estoque.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-10 text-green-800">
        Estoque de Produtos - AGROVIDA
      </h1>

      <div className="flex flex-wrap gap-8">
        {produtos.map((produto) => (
          <div
            key={produto.id}
            className="w-80 bg-white rounded-2xl shadow-lg p-6 relative"
          >
            <div className="absolute left-0 top-0 h-full w-2 bg-green-700 rounded-l-2xl"></div>

            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {produto.nome}
            </h3>

            <p className="text-gray-500 mb-6">
              Preço: R$ {Number(produto.preco).toFixed(2)}
            </p>

            <div className="flex justify-between items-center">
              <span className="text-xs tracking-widest text-gray-400 uppercase">
                Disponível
              </span>

              <span
                className={`text-lg font-bold ${
                  Number(produto.estoque) < 10
                    ? "text-red-600"
                    : "text-green-700"
                }`}
              >
                {produto.estoque} un
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
