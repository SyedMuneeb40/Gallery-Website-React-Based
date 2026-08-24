import React from "react";
import Styles from './Footer.module.css'

const Footer = () => {
    return (
        <div className={Styles.container}>
            <h2 className= {Styles.headings}>All rights are Reserved</h2>
            <h2 className= {Styles.headings}>Developed By : Syed Muneeb</h2>
        </div>
    );
};

export default Footer;