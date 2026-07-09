import ciclope from "./ciclope.png"
import wolwerine from "./wolwerine.png"
import wendigo from "./Wendigo145.png"
import tempestade from './tempestade.png'
import mistica from "./mistica.png"
import magneto from "./magneto.png"
import deadpool from "./deadpool.png"
import apocalipse from "./apocalipse.png"
import gelo from "./gelo.png"
import emma from "./emmafrost.png"
import sinistro from "./sinistro.png"
import bishop from "./bishop.png"
import './ImagemPersonagens.css'
const personagens = [
    {
    id: 1,
    name: "Ciclope",
    alias: "Scott Summers",
    team: "hero",
    power: "Raio óptico",
    imagem: ciclope, imagemclass: "imagem-ciclope"

    },
    {

    id: 2,
    name: "Wolwerine",
    alias: "Scott Summers",
    team: "hero",
    power: "Regeneração + Adamantinum",
    imagem: wolwerine, imagemclass: "imagem-wolwerine"

    }, 
    {
    id: 3,
    name: "Wendigo",
    alias: "Wendigo",
    team: "villain",
    power: "Força e resistência",
    imagem: wendigo, imagemclass: "imagem-wendigo"
  },
  {
  id: 4,
  name: "Tempestade",
  alias: "Ororo Munroe",
  team: "hero",
  power: "Controla o clima",
  imagem: tempestade, imagemclass: "imagem-tempestade"
},
{
  id: 5,
  name: "Magneto",
  alias: "Erik Lehnsherr",
  team: "villain",
  power: "Controle magnético",
   imagem: magneto, imagemclass: "imagem-magneto"
},
{
  id: 6,
  name: "Mística",
  alias: "Raven Darkhölme",
  team: "anti",
  power: "Metamorfose corporal",
  imagem: mistica, imagemclass: "imagem-mistica"
}, 
{
  id: 7,
  name: "Deadpool",
  alias: "Wade Wilson",
  team: "anti",
  power: "Regeneração + humor duvidoso",
  imagem: deadpool, imagemclass: "imagem-deadpool"
},
{
  id: 8,
  name: "Apocalipse",
  alias: "En Sabah Nur",
  team: "villain",
  power: "Controle molecular do corpo",
  emoji: "☠️",
  imagem: apocalipse, imagemclass: "imagem-apocalipse"
  
},
{
  id: 9,
  name: "Homem-Gelo",
  alias: "Bobby Drake",
  team: "hero",
  power: "Termocinese + Criocinese",
  imagem: gelo, imagemclass: "imagem-gelo"
},
{
  id: 10,
  name: "Emma-Frost",
  alias: "Emma Grace",
  team: "anti",
  power: "Telepatia",
  imagem: emma, imagemclass: "imagem-emma" 
}, 
{
  id: 11,
  name: "Senhor Sinistro",
  alias: "Nathaniel Essex",
  team: "villain",
  power: "Telepatia",
  imagem: sinistro, imagemclass: "imagem-sinistro" 

},
{
  id: 12,
  name: "Bishop",
  alias: "Lucas Bishop",
  team: "anti",
  power: "Absorção cinética",
  imagem: bishop, imagemclass: "imagem-bishop" 

}
]

export default personagens