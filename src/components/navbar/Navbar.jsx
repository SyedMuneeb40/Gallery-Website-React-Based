import React from "react";
import Styles from "./Navbar.module.css"

const Navbar = ()=>{
    return(
        <div className= {Styles.container}>
            <h1>Da Vinci Gallery</h1>
            <ul>
                <li> <a href="/">Home</a> </li>
                <li> <a href="/">Contact</a> </li>
                <li> <a href="/">About</a> </li>
                <li> <a href="/">Gallery</a> </li>
            </ul>
        </div>
    );
};

export default Navbar;