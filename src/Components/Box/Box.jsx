import './Box.css'

function Box() {

    return (

        <div className="box-container">
            <div className="box-one">
                <h2>1963</h2>
                    <p className="stat-desc">Criados por Stan Lee e Jack Kirby nas páginas da Marvel Comics</p>

            </div>
               <div className="box-two">
                <h2>60+</h2>
                     <p className="stat-desc">Mais de seis décadas inspirando gerações com histórias de coragem e identidade</p>
            </div>
               <div className="box-tree">
                <h2>200+</h2>
                    <p className="stat-desc">Centenas de mutantes, cada um com sua história, poder e propósito único</p>

            </div>
        </div>
    )
}

export default Box;