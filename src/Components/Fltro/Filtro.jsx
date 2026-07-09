import './Filtro.css'
function Filtro({setFilter}) {

    return (
        <div>
        <button className="btn" type="button" onClick={() => setFilter("all")}aria-label="todos">Todos</button>
         <button className="btn" type="button" onClick={() => setFilter("anti")} aria-label="anti-herois">Anti-Herois</button>
         <button className="btn" type="button" onClick={() => setFilter("villain")}   aria-label="viloes">Vilões</button>
         <button className="btn" type="button" onClick={() => setFilter("hero")}aria-label="x-man">X-man</button>
        </div>
    
     )
}

export default Filtro;

//onClick={() => setFilter("")}quando clicar, chama setFilter("all") que muda o filtro para "..."
//aria-label="..." — acessibilidade, descreve o botão para leitores de tela
