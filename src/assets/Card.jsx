import { CiTrash } from "react-icons/ci";
import { GoPencil } from "react-icons/go";
export default function Card({ produto }) {
  return (
    <div className="card">
      <div className="buttons">
        <button className="delete">
          <CiTrash />
        </button>
        <button className="edit">
          <GoPencil />
        </button>
      </div>

      <img src={produto.imagem} alt="produto.nome" />
      <h3>{produto.nome}</h3>
      <p className="descricao">{produto.descrcao}</p>
      <p className="preco">{produto.preco.toFixed(2)}</p>
    </div>
  );
}
