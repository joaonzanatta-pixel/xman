import './rodape.css'
import xman  from './xman.png';

function Rodape () {

    return (
        <div className='footer'>
            <p>Desenvolvido por Joao</p>
            <img src={xman}></img>
        </div>
    )
}

export default Rodape;