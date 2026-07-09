import './Sobre.css'
import xavier from './xavier.jpg'
function Sobre() {

    return (

        <div className='sobre-container'>
            <div className='container-paragrafo'>
                <h1 className="sobre-titulo">Os X-Man</h1>
            <p className="sobre-texto">"Em cada geração, surgem aqueles que são diferentes."</p>
            <hr></hr>
            <p className='sobre-texto'>Criados por Stan Lee e Jack Kirby em 1963, os X-Men nasceram como uma metáfora poderosa para o preconceito racial e social que assolava os Estados Unidos na época. São mutantes — seres humanos portadores do gene X, que ao despertar concede poderes extraordinários. Diferente de outros heróis, eles não escolheram seus poderes. Nasceram com eles, e por isso são temidos, perseguidos e rejeitados pela própria sociedade que juram proteger.</p>
            <p className='sobre-texto'>Liderados pelo telepata Professor Charles Xavier, os X-Men lutam por um mundo que os teme e os odeia. Xavier fundou sua escola não apenas para treinar mutantes, mas para provar que humanos e mutantes podem coexistir em paz. Contra ele, Magneto — seu antigo amigo — acredita que mutantes são a próxima etapa da evolução humana e devem dominar, não servir. Entre esses dois ideais opostos, os X-Men caminham, defendendo quem os rejeita.</p>

            </div>
            <img src={xavier} alt='Professor Xavier'
            className='xavier-img'></img>
        </div>

    )
}

export default Sobre;