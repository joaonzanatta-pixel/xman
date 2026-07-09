import './Modal.css'

function Modal({ personagem, onClose }) {
  //modal recebe duas props ( personagem ( array ) (o objeto com os dados do personagem clicado) onClose uma funcao que vem do componente pai, usada para fechar o modal ( podemos utilizar setPersonagemSelecionado(null)))

  return (

    <div className='modal-overlay' onClick={onClose}>
      <div className='modal-box' onClick={e => e.stopPropagation()}>
        <button className="modal-fechar" onClick={onClose}>✕</button>
        <img src={personagem.imagem} alt={personagem.name} className="modal-imagem" />
        <h2 className="modal-nome">{personagem.name}</h2>
        <p className="modal-alias">{personagem.alias}</p>
        <span className="modal-poder">{personagem.power}</span>
        <p className="modal-descricao">{personagem.descricao}</p>
      </div>

    </div>
  )
}

export default Modal;