
function Navbar(){
    const navList =['Home', 'About', 'Services', 'Contact'];

    return(
        <nav className="navbar">
            <h1 style={{ color: '#b213f0' }}>ShopEasy</h1>
            <ul className="nav-list">
                {navList.map((item) => (
                    <li><a href={`#`}>{item}</a></li>
                ))}
            </ul>

            <button className="loginbtn">Login</button>
        </nav>
    )
}

export default Navbar;