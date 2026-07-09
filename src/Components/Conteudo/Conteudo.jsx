import './Conteudo.css'

function Conteudo() {

    return (

        <div className="conteudo-container">
            <div className='box-conteudo1'>
                <h1 className='h1-conteudo'>X-Man</h1>
                <p className='p-conteudo'>Guiados pelo sonho do Professor Charles Xavier, os X-Men acreditam que humanos e mutantes podem viver em paz. Mesmo sendo temidos, perseguidos e rejeitados pela sociedade que protegem, nunca abandonam seus valores. Para eles, a verdadeira força não está nos poderes — está na escolha de fazer o bem quando o mundo te vira as costas.</p>
            </div>
            <div className='box-conteudo2'>
                <h1 className='h1-conteudo'>Vilões</h1>
                <p className='p-conteudo'>Liderados por Magneto, os vilões acreditam que mutantes são a próxima etapa da evolução humana — e que a humanidade deve ser dominada, não protegida. Nasceram do mesmo ódio e preconceito que os X-Men enfrentam, mas escolheram um caminho diferente: o da força, do medo e da supremacia mutante.</p>
            </div>
            <div className='box-conteudo3'>
                <h1 className='h1-conteudo'>Anti-heróis:</h1>
                <p className='p-conteudo'>Nem heróis, nem vilões — os anti-heróis caminham numa linha tênue entre os dois mundos. Deadpool age pelo caos e pelo instinto. Mística pela sobrevivência e conveniência. Não seguem o sonho de Xavier nem a visão de Magneto. Seguem apenas suas próprias regras, em seus próprios termos.
                </p>
            </div>
        </div>
    )
}

export default Conteudo;