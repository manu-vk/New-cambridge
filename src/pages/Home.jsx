import { useState, useEffect } from "react";

import banner3 from "../assets/banner3.jpg";
import banner4 from "../assets/banner4.jpg";
import banner5 from "../assets/banner5.jpg";

const banners = [banner3, banner4, banner5];

function Home() {
    const [currentBanner, setCurrentBanner] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentBanner((prev) => (prev + 1) % banners.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section
            className="w-full
                       min-h-[500px] sm:min-h-[550px] lg:min-h-[650px]
                       bg-gradient-to-br from-[#07152e] via-[#102c55] to-[#061329]
                       flex items-center overflow-hidden"
        >

            <div
                className="max-w-7xl w-full mx-auto
                           px-5 sm:px-8 lg:px-10
                           py-10 sm:py-12 lg:py-16
                           flex flex-col lg:flex-row
                           items-center justify-around
                           gap-8 sm:gap-10 lg:gap-12"
            >

                {/* Left Side - Text */}

                <div
                    className="flex-1 text-white
                               text-center lg:text-left
                               translate-x-0 xl:translate-x-15"
                >

                    <p
                        className="text-blue-300 uppercase
                                   tracking-[2px] sm:tracking-[3px] lg:tracking-[4px]
                                   text-xs sm:text-sm mb-3 sm:mb-5"
                    >
                        Welcome to New Cambridge
                    </p>

                    <h1
                        className="text-3xl sm:text-4xl md:text-5xl
                                   lg:text-4xl xl:text-5xl
                                   font-bold leading-tight"
                    >
                        A Community That

                        <span className="block text-blue-300">
                            Learns Together
                        </span>
                    </h1>

                    <p
                        className="text-gray-300
                                   text-sm sm:text-base lg:text-lg
                                   mt-4 sm:mt-6
                                   leading-6 sm:leading-8
                                   max-w-xl mx-auto lg:mx-0"
                    >
                        Empowering students with knowledge, creativity and values
                        to achieve excellence in every aspect of life.
                    </p>

                    <div
                        className="flex flex-col sm:flex-row
                                   items-center justify-center lg:justify-start
                                   gap-3 sm:gap-4 mt-6 sm:mt-8"
                    >

                        <button
                            className="bg-blue-500 hover:bg-blue-600
                                       px-6 sm:px-8 xl:px-10
                                       py-3 xl:py-4
                                       text-base xl:text-lg font-semibold
                                       rounded-full text-white
                                       transition-all duration-300"
                        >
                            Explore More
                        </button>

                        <button
                            className="border border-white/50
                                       hover:bg-white hover:text-[#07152e]
                                       px-6 sm:px-7 py-3
                                       text-sm sm:text-base
                                       rounded-full transition"
                        >
                            Admission Enquiry
                        </button>

                    </div>

                </div>

                {/* Right Side - Circular Image */}

                <div className="flex-1 flex justify-center items-center">

                    <div
                        className="w-[250px] h-[250px]
                                   sm:w-[320px] sm:h-[320px]
                                   md:w-[380px] md:h-[380px]
                                   lg:w-[360px] lg:h-[360px]
                                   xl:w-[480px] xl:h-[480px]
                                   rounded-full overflow-hidden
                                   border-4 border-white
                                   shadow-2xl shadow-blue-400/20"
                    >

                        <img
                            key={currentBanner}
                            src={banners[currentBanner]}
                            alt="New Cambridge School"
                            className="w-full h-full object-cover
                                       transition-opacity duration-700"
                        />

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Home;