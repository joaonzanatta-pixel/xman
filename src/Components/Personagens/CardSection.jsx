import personagens from "./Personagens";
import CardPersonagens from "./CardPersonagens";
import './CardPersonagem.css'
import { useState } from "react"
import Filtro from "../Fltro/Filtro";
import Modal from "./Modal";


function CharactersSection() {
// filter = valor atual (all, hero, villain ou anti) 
//setfilter = valor que el evai receber
// all = valor inicial

  const [filter, setFilter] = useState("all");
const [personagemSelecionado, setPersonagemSelecionado] = useState(null)
  const filtered = personagens.filter(filtro =>
    filter === "all" ? true : filtro.team === filter
  );

  return (
    
    <section className="cards-container">
      <Filtro setFilter={setFilter} />
      <div className="cards-container">
      {filtered.map(char => (
        <CardPersonagens key={char.id} personagens={char} onClick={() => setPersonagemSelecionado(char)}/>
        //key={char.id} (obrigatorio no .map(), o React usa para identificar cada card unicamente.)
        //personagens={char} (pasa os dados do personagem pro card)
        //on click... ( Quando o usuário clicar no card, chama o setPersonagemSelecionado passando aquele personagem especifico.)
      ))}
      </div>

        {personagemSelecionado && (
  <Modal 
    personagem={personagemSelecionado}
    onClose={() => setPersonagemSelecionado(null)}
  />
)}
    </section>
  );
}

export default CharactersSection;