import './ImagemPersonagens.css'

function CardPersonagens({ personagens, onClick }) {

    return (
        <div className="container" onClick={onClick}>
             <div className="card">
            <h3>{personagens.name}</h3>
            <p>{personagens.alias}</p>
            <span>{personagens.power}</span>
            <img src={personagens.imagem} alt={personagens.name} className={personagens.imagemclass} />
        </div>
     </div>
    );
}

export default CardPersonagens;