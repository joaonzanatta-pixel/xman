import banner from './assets/banner.jpg';
import './Banner.css'
function Banner() {


    return (
        <header className="banner">
             <img className='banner' src={banner} alt="Banner"></img>
        </header>

    )
}

export default Banner;