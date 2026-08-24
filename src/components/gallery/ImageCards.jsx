import React from "react";
import Styles from './Gallery.module.css'

const ImageCards = ( { imageData } ) => {
    return(
        <div className={Styles.imageCardContainer}>
            <img src= {imageData.imgurl} alt="Loading Image"/>
            <h1 className={Styles.title}> {imageData.imagename}</h1>
            <p className={Styles.para}>{imageData.imageDescription}</p>
            <div className= {Styles.aurthorContainer}>
                <p>Author : {imageData.authorName}</p>
                <p>Date : {imageData.date}</p>
            </div>
        </div>
    );
};

export default ImageCards;