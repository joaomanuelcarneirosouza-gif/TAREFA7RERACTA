
import "./App.css";


function Disponiveis({ livros }) {
  return (
    <div className="secao">
      <h2> Disponíveis</h2>

      {livros.map((livro) => (
        <div className="livro" key={livro.id}>
          <h3>{livro.titulo}</h3>
          <p>Autor: {livro.autor}</p>
        </div>
      ))}
    </div>
  );
}


function Emprestados({ livros }) {
  return (
    <div className="secao">
      <h2> Emprestados</h2>

      {livros.map((livro) => (
        <div className="livro" key={livro.id}>
          <h3>{livro.titulo}</h3>
          <p>Autor: {livro.autor}</p>
          <p>Emprestado para: {livro.pessoa}</p>
        </div>
      ))}
    </div>
  );
}


function Reservados({ livros }) {
  return (
    <div className="secao">
      <h2> Reservados</h2>

      {livros.map((livro) => (
        <div className="livro" key={livro.id}>
          <h3>{livro.titulo}</h3>
          <p>Autor: {livro.autor}</p>
          <p>Data da reserva: {livro.data}</p>
        </div>
      ))}
    </div>
  );
}


function App() {
  const livrosDisponiveis = [
    { id: 1, titulo: "Dom Casmurro", autor: "Machado de Assis" },
    { id: 2, titulo: "O Pequeno Príncipe", autor: "Antoine de Saint-Exupéry" },
    { id: 3, titulo: "A Revolução dos Bichos", autor: "George Orwell" }
  ];

  const livrosEmprestados = [
    { id: 1, titulo: "Harry Potter", autor: "J.K. Rowling", pessoa: "João" },
    { id: 2, titulo: "O Hobbit", autor: "J.R.R. Tolkien", pessoa: "Maria" }
  ];

  const livrosReservados = [
    { id: 1, titulo: "1984", autor: "George Orwell", data: "30/11/2026" },
    { id: 2, titulo: "Percy Jackson", autor: "Rick Riordan", data: "28/11/2026" }
  ];

  return (
    <>
      <h1 className="titulo">Minha Biblioteca</h1>

      <div className="container">
        <Disponiveis livros={livrosDisponiveis} />

        <Emprestados livros={livrosEmprestados} />

        <Reservados livros={livrosReservados} />
      </div>
    </>
  );
}

export default App;
