import { useState } from "react";
import styles from './Nav.module.css'

function Navbar(){
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => setMenuOpen(!menuOpen);

    return (

            <div className={`${styles.nav} ${menuOpen ? styles.active : ""}`}>
                <h2>2rism</h2>

                <div className={`${styles.burger} ${menuOpen ? styles.active : ""}`}
                onClick={toggleMenu}
                >
                {menuOpen ? "✖" : "☰"}
            </div>


                <ul
                style={{
                display: menuOpen ? "flex" : "",
                flexDirection: menuOpen ? "column" : "",
                }}>
                    <li><a href="">home</a></li>
                    <li><a href="">hotels</a></li>
                    <li><a href="">restaurants</a></li>
                    <li><a href="">tours</a></li>
                    <li><a href="">destinations</a></li>
                    <li><a href="">activities</a></li>
                    <li><a href="">contact</a></li>
                </ul>
                <div className={styles.logotip}>

                    <div className={styles.name}>
                     <p id={styles.name}>Hola,</p>
                     <p id={styles.surname}>Ales Nesetrii</p>
                    </div>
                    
                    <img src="logo.png" alt="" /> 
                </div>
            </div>
    );
};

export default Navbar;
