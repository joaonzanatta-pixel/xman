import './Header.css'
function Navbar() {
    return (
        <nav className="navbar">
            <div className='container'>
                <h1 id='titulo'>X-MEN</h1>
                <ul>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#mutantes">Mutantes</a></li>
                    <li><a href="#historia">Historia</a></li>
                </ul>
             </div >
        </nav>
    )
}

export default Navbar;