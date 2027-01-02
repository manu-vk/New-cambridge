
import { useState } from "react";
import { academicFeatures } from "../data/navigation";
import { BookOpen, GraduationCap, ClipboardCheck, Lightbulb } from "lucide-react";
import bg1 from "../assets/academichm-1.png";
import bg2 from "../assets/academichm-2.png";
import bg3 from "../assets/academichm-3.png";
import bg4 from "../assets/academichm-4.png";
import academicImg1 from "../assets/academichm-5.png";
import academicImg2 from "../assets/academichm-6.png";
const academicIcons = [BookOpen, GraduationCap, ClipboardCheck, Lightbulb];
const cardImages = [bg1, bg2, bg3, bg4];

function Academics() {
    const [scrollOffset, setScrollOffset] = useState(0);

    const handleColumnScroll = (e) => {
        setScrollOffset((prev) =>
            Math.max(0, Math.min(420, prev + e.deltaY))
        );
    };

    return (
        <section className="w-full py-5 px-5">
            <div className="max-w-7xl mx-auto text-center">

                {/* Heading with Images */}
                <div className="flex items-center justify-center gap-3 md:gap-10 mb-6">

                    {/* Left Image */}
                    <img
                        src={academicImg1}
                        alt="Academic decoration"
                        className="w-12 h-12 md:w-24 md:h-24 lg:w-62 lg:h-62 object-contain"
                    />

                    {/* Center Heading */}
                    <div className="text-center">
                        <p className="text-green-800 uppercase tracking-widest text-sm mb-3">
                            Academics
                        </p>

                        <h1 className="text-2xl md:text-5xl font-bold text-gray-800">
                            A Strong{" "}
                            <span className="text-green-800">
                                Academic Foundation
                            </span>
                        </h1>
                    </div>

                    {/* Right Image */}
                    <img
                        src={academicImg2}
                        alt="Academic decoration"
                        className="w-12 h-12 md:w-24 md:h-24 lg:w-52 lg:h-52 object-contain"
                    />

                </div>

                {/* Description */}
                <p className="text-gray-600 text-lg leading-8 max-w-4xl mx-auto mb-12">
                    Structured curriculum, engaging resources and continuous assessment
                    to nurture curious minds and confident learners.
                </p>

                {/* Academic Cards */}
                <div
                    className="w-full h-[400px] overflow-hidden grid grid-cols-2 gap-5"
                    onWheel={handleColumnScroll}
                >
                    {/* First Column */}
                    <div
                        className="flex flex-col gap-5 transition-transform duration-300"
                        style={{ transform: `translateY(-${scrollOffset}px)` }}
                    >
                        {[academicFeatures[0], academicFeatures[2]].map((item) => (
                            <div
                                key={item.number}
                                className={`${item.color} h-[400px] shrink-0
                rounded-2xl relative overflow-hidden
                text-white text-left`}
                                style={{
                                    backgroundImage: `url(${cardImages[Number(item.number) - 1]})`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                    backgroundRepeat: "no-repeat",
                                }}
                            >
                                {/* Number */}
                                <span
                                    className="absolute top-[5px] left-[5px] z-10
               text-5xl font-bold underline underline-offset-8"
                                    style={{
                                        color: item.accent,
                                        textDecorationColor: item.accent,
                                    }}
                                >
                                    {item.number}
                                </span>
                               
                                <div
                                    className="absolute top-5 right-5 z-10
               w-16 h-16 flex items-center justify-center
               rounded-full transition-all duration-500
               hover:rotate-12 hover:scale-125 cursor-pointer"
                                    style={{ backgroundColor: item.accent }}
                                >
                                    <item.icon size={36} color="white" strokeWidth={1.8} />
                                </div>

                                {/* Title and Description */}
                                <div className="absolute top-1/2 left-8 right-8 -translate-y-1/2">
                                    <h2 className="text-3xl font-bold mb-3 text-black">
                                        {item.title}
                                    </h2>

                                    <p className="text-black text-lg font-medium">{item.description}</p>
                                </div>

                                {/* Learn More Button */}
                                <button
                                    type="button"
                                    className="absolute bottom-5 left-5 flex items-center gap-3
               px-5 py-3 rounded-full bg-white text-black
              font-semibold cursor-pointer
               transition-colors duration-300 hover:bg-white/20"
                                >
                                    Learn More
                                    <span aria-hidden="true">→</span>
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Second Column - Opposite Movement */}
                    <div
                        className="flex flex-col gap-5 transition-transform duration-300"
                        style={{ transform: `translateY(-${420 - scrollOffset}px)` }}
                    >
                        {[academicFeatures[3], academicFeatures[1]].map((item) => (
                            <div
                                key={item.number}
                                className={`${item.color} h-[400px] shrink-0
                rounded-2xl relative overflow-hidden
                text-white text-left`}
                                style={{
                                    backgroundImage: `url(${cardImages[Number(item.number) - 1]})`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                    backgroundRepeat: "no-repeat",
                                }}
                            >
                                {/* Number */}
                                <span
                                    className="absolute top-[5px] left-[5px] z-10
               text-5xl font-bold underline underline-offset-8"
                                    style={{
                                        color: item.accent,
                                        textDecorationColor: item.accent,
                                    }}
                                >
                                    {item.number}
                                </span>
                               <div
                                    className="absolute top-5 right-5 z-10
               w-16 h-16 flex items-center justify-center
               rounded-full transition-all duration-500
               hover:rotate-12 hover:scale-125 cursor-pointer"
                                    style={{ backgroundColor: item.accent }}
                                >
                                    <item.icon size={36} color="white" strokeWidth={1.8} />
                                </div>

                                {/* Title and Description */}
                                <div className="absolute top-1/2 left-8 right-8 -translate-y-1/2">
                                    <h2 className="text-3xl font-bold mb-3 text-black">
                                        {item.title}
                                    </h2>

                                    <p className="text-black text-lg font-medium">{item.description}</p>
                                </div>

                                {/* Learn More Button */}
                                <button
                                    type="button"
                                    className="absolute bottom-5 left-5 flex items-center gap-3
               px-5 py-3 rounded-full  bg-white text-black
                font-semibold cursor-pointer
               transition-colors duration-300 hover:bg-white/20"
                                >
                                    Learn More
                                    <span aria-hidden="true">→</span>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Academics;
