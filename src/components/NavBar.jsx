import LogoForever from "../assets/logo-FOREVER.svg";
import CartWidget from './CartWidget';

const NavBar = () => {
    return(
        <header className="navbar">
            <div className="nav-container">
                <div className="logo">
                 <a href="#">
                    <img src={LogoForever} alt="Logo Forever" />
                 </a>
                </div>

               <nav className='nav-menu'>
                <a href="#">HOME</a>
                <a href="#">COLLECTION</a>
                <a href="#">ABOUT</a>
                <a href="#">CONTACT</a>
               </nav>

               <div className='cart-container'>
                <CartWidget />
               </div>

            </div>
        </header>
    );
};

export default NavBar;