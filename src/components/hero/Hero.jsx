import React from "react";
import Styles from './Hero.module.css'


const Hero = () => {

    return (
        <div className= {Styles.container}>
            <h1 className= {Styles.title}>Leonardo Di Venci</h1>
            <h2>Description:</h2>
            <p className={Styles.para}>Leonardo di ser Piero da Vinci <strong> 15 April 14522 May 1519 </strong> was an Italian polymath of the High Renaissance who was active as a painter, draughtsman, engineer, scientist, theorist, sculptor, and architect.While his fame initially rested on his achievements as a painter, he has also become known for his notebooks, in which he made drawings and notes on a variety of subjects, including anatomy, astronomy, botany, cartography, painting, and palaeontology. Leonardo is widely regarded as a genius who epitomised the Renaissance humanist ideal and his collective works contributed to the development of European art to an extent rivalled only by that of his younger contemporary Michelangelo.</p>
            <h2>Profession:</h2>
            <p className={Styles.para}>Da Vinci’s interests ranged far beyond fine art. He studied nature, mechanics, anatomy, physics, architecture, weaponry and more, often creating accurate, workable designs for machines like the bicycle, helicopter, submarine and military tank that would not come to fruition for centuries. He was, wrote Sigmund Freud, “like a man who awoke too early in the darkness, while the others were all still asleep.”</p>
        </div>
    );
};

export default Hero;