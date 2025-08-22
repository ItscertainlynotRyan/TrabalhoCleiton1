import "./App.css";
import Produtoprops from "./Produto";
import PessoaProps from "./CartaoPessoa";

function App() {
  return (
    <>
      <div className="App">
        <Produtoprops
          nomeClasse="Produto"
          idNome="1"
          nomeProduto="Arroz"
          precoproduto="R$ 100,00"
        />

        <PessoaProps
          classeNome="PessoaNome"
          idNome="1"
          nomePessoa="Ryan"
          classeIdade="PessoaIdade"
          idIdade="2"
          idadePessoa="Idade: 29 anos"
          nomeProfissao="PessoaProfissao"
          idProfissao="3"
          profissaoPessoa="Profissão: CLT :("
        />
      </div>
    </>
  );
}

export default App;
