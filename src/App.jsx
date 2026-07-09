
import Banner from './Components/Banner/banner'
import Navbar from './Components/Header/Header'
import Header from './Components/Header/Header'
import Quiz from './Components/Quizes/Quizes'
import CharactersSection from './Components/Personagens/CardSection'
import Filtro from './Components/Fltro/Filtro'
import Sobre from './Components/Sobre/Sobre'
import Box from './Components/Box/Box'
import Conteudo from './Components/Conteudo/Conteudo'
import Citacao from './Components/Citacao/Citacao'
import Historia from './Components/Historia/Historia'
import Rodape from './Components/rodape/rodape'


function App() {
  return (
    <div className="app">
      <Navbar />
      <Banner />
      <section id='home'>
        <CharactersSection />
      </section>
      <section id='mutantes'>
        <Sobre />
      </section>
      <Box />
      <Conteudo />
      <section id='historia'>
        <Citacao />
        <Historia />
        <Rodape />
      </section>

    </div>
  )
}

export default App