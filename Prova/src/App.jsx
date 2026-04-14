import { useState, useEffect } from "react";

function App() {
  // useState
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");

  // useEffect
  useEffect(() => {
    console.log("Sistema de Produtos iniciado");
  }, []);

  const adicionarProduto = () => {
    if (!nome || !preco) return;

    const novoProduto = {
      id: Date.now(),
      nome,
      preco
    };

    setProdutos([...produtos, novoProduto]);
    setNome("");
    setPreco("");
  };

  return (
    <div style={{ textAlign: "center" }}>
      
      {/* StatusBar */}
      <header style={{ background: "#222", color: "#fff", padding: "10px" }}>
        <h1>Sistema de Produtos</h1>
      </header>

      {/* Imagem */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/263/263142.png"
        width="120"
      />

      <h2>Cadastro de Produtos</h2>

      <input
        type="text"
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <br /><br />

      <input
        type="number"
        placeholder="Preço"
        value={preco}
        onChange={(e) => setPreco(e.target.value)}
      />
      <br /><br />

      <button onClick={adicionarProduto}>
        Adicionar Produto
      </button>

      <h2>Lista de Produtos</h2>

      {/* map */}
      <ul>
        {produtos.map((p) => (
          <li key={p.id}>
            {p.nome} - R$ {p.preco}
          </li>
        ))}
      </ul>

      {/* Footer */}
      <footer style={{ marginTop: "20px", background: "#eee" }}>
        <p>Luiz Ricardo Ramos - {new Date().toLocaleDateString()}</p>
      </footer>

    </div>
  );
}

export default App;