import heroImg from '../assets/pngegg.png'
function Hero() {
    return (
        <div className="hero">
            <div className="hero-left">
                <h1>Find Product you Love</h1>
                <p>Discover a wide range of products that cater to your needs and preferences. Shop with ease and confidence, knowing that quality and satisfaction are our top priorities.</p>
                <button className="shopnowbtn" >Shop Now</button>
            </div>
            <div className="hero-right">
                <img src={heroImg} alt="Hero Image" className="hero-img" />
            </div>
        </div>
    )
}

export default Hero