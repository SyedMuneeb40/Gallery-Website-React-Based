import React from "react";
import Styles from './Gallery.module.css'
import ImageCards from "./ImageCards";

const Gallery = ({ images }) => {
    return (
        <div className= {Styles.galleryContainer}>
            <h2 className={Styles.galleryheading}>Gallery:</h2>
            <div className={Styles.galleryFlexContainer}>
                {images.map((element) => {
                return  <ImageCards imageData = {element}/>
                })}
            </div>
        </div>
    );

};

export default Gallery;