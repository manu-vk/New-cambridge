import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import image1 from "../assets/banner2.jpg";
import image2 from "../assets/banner3.jpg";
import image3 from "../assets/banner4.jpg";

function Announcementcard() {

    const images = [image1, image2, image3];

    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) =>
            prev === 0 ? images.length - 1 : prev - 1
        );
    };

    useEffect(() => {
        const interval = setInterval(nextSlide, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
         <>
       <div className="w-full max-w-7xl mx-auto mt-10 relative overflow-hidden rounded-2xl shadow-xl">

            <img
                src={images[currentIndex]}
                alt="School"
                className="w-full h-[350px] md:h-[450px] object-cover"
            />

            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow"
            >
                <ChevronLeft size={24} />
            </button>

            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-3 rounded-full shadow"
            >
                <ChevronRight size={24} />
            </button>

            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full ${
                            currentIndex === index
                                ? "bg-white"
                                : "bg-white/50"
                        }`}
                    />
                ))}
            </div>

        </div>
        
       </>
    );
}

export default Announcementcard;