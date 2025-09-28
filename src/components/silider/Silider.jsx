import React, { useState } from "react";
import styles from "./silider.module.css";

function Silider() {
    const images = [
        "https://i.pinimg.com/originals/0d/88/7e/0d887e3b582815274a616b83ef868265.jpg",
        "https://www.mrporter.com/cms/ycm/resource/blob/327794/9f95875ae70a7c490e52f7ecb4add00b/762c71b3-36b0-4d87-9865-2a0d97287dc3-data.jpg",
        "https://avatars.mds.yandex.net/i?id=f67442c0a63476262984862a689fc81b_l-5221309-images-thumbs&n=13"
    ];

    const [current, setCurrent] = useState(0);

    const prevSlide = () => {
        setCurrent((prev) => (prev - 1 + images.length) % images.length);
    };

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % images.length);
    };

    return (
        <div className={styles.siliderimg}>
            <div className={styles.silider}>
                <img
                    src={images[current]}
                    alt="slider"
                    className={styles.sliderImage}
                />

                {/* Left button */}
                <button className={styles.arrowLeft} onClick={prevSlide}>
                    &#10094;
                </button>

                {/* Right button */}
                <button className={styles.arrowRight} onClick={nextSlide}>
                    &#10095;
                </button>
            </div>
        </div>
    );
}

export default Silider;
