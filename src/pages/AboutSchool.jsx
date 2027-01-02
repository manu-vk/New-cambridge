import { useState } from "react";
import bookpage from "../assets/bookpage.jpg";
import about1 from "../assets/about1.jpg";
import about2 from "../assets/about2.jpg";
import about3 from "../assets/about3.jpg";
import aboutshape1 from "../assets/aboutshape1.png";
import aboutshape2 from "../assets/aboutshape2.png";
import aboutshape3 from "../assets/aboutshape3.png";

function AboutSchool() {

    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();

        const x = (e.clientX - rect.left - rect.width / 2) / 25;
        const y = (e.clientY - rect.top - rect.height / 2) / 25;

        setMousePosition({ x, y });
    };
    return (
        <>

            <section
                className="w-full h-[300px] md:h-[200px] bg-cover bg-center bg-no-repeat
                   flex items-center justify-center relative"
                style={{
                    backgroundImage: `url(${bookpage})`,
                }}
            >

                <div className="absolute inset-0 bg-black/50"></div>


                <div className="relative z-10 text-center px-5">
                    <h1 className="text-3xl md:text-4xl font-bold text-white">
                        About Our School
                    </h1>

                    <div className="w-24 h-0.5 bg-yellow-400 mx-auto mt-5 rounded-full"></div>
                </div>
            </section>


            <section className="w-full py-16 px-5">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">


                    {/* Left Side - Image Collage */}
                    <div
                        className="relative w-full h-[500px] flex items-center justify-center"
                        onMouseMove={handleMouseMove}
                        onMouseLeave={() => setMousePosition({ x: 0, y: 0 })}
                        style={{
                            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
                            transition: "transform 0.2s ease-out",
                        }}
                    >
    
                        <img
                            src={aboutshape1}
                            alt=""
                            className="absolute w-[300px] h-[300px] rounded-full object-cover
             top-[50px] left-[50px] opacity-80 shadow-lg"
                        />

                        <img
                            src={aboutshape2}
                            alt=""
                            className="absolute w-[400px] h-[400px] rounded-full object-cover
             bottom-5 right-8 opacity-80 shadow-lg"
                        />

                        <img
                            src={aboutshape3}
                            alt=""
                            className="absolute w-[250px] h-[250px] rounded-full object-cover
             top-[50px] left-[50px] opacity-80 shadow-lg"
                        />

                        {/* Main Images */}
                        <img
                            src={about1}
                            alt="School"
                            className="absolute w-52 h-64 md:w-64 md:h-80 object-cover
             rounded-2xl shadow-2xl top-5 left-10 z-10"
                        />

                        <img
                            src={about2}
                            alt="Students"
                            className="absolute w-52 h-64 md:w-64 md:h-80 object-cover
             rounded-2xl shadow-2xl top-1/2 -translate-y-1/2 right-5 z-20
             border-4 border-white"
                        />

                        <img
                            src={about3}
                            alt="Learning"
                            className="absolute w-52 h-64 md:w-64 md:h-80 object-cover
             rounded-2xl shadow-2xl bottom-5 left-10 z-30
             border-4 border-white"
                        />

                    </div>


                    <div className="w-full space-y-5">

                        <div>

                            <h2 className="text-3xl md:text-4xl font-bold text-orange-400">
                                About New Cambridge{" "}
                                <span className="text-orange-400">Public School</span>
                            </h2>

                            <div className="w-20 h-1 bg-yellow-400 mt-4 rounded-full"></div>
                        </div>

                        <div className="space-y-4 text-gray-600 text-base leading-7 text-justify">

                            <p>
                                New Cambridge Public School is running under the aegis of
                                Shree Revannasiddeshwara Educational and Rural Development
                                Trust, which was established in 2002. It has established many
                                institutions under the able guidance of Mr. B. C. Mohan,
                                President of New Cambridge Public School.
                            </p>

                            <p>
                                New Cambridge Public School is a vibrant learning community
                                where students are provided with high-quality education that
                                has breadth, depth, opportunity and is holistic in its
                                preparation for post-school future.
                            </p>

                            <p>
                                It is situated at 27/7, 1st Main, Doddanagamangala,
                                Electronic City, Bangalore. We are always committed to
                                creating an environment in the school which helps young
                                minds to blossom and provides a platform for individual
                                thinking and holistic development of the child's personality.
                            </p>

                            <p>
                                We set standards and goals for ourselves and strive to
                                achieve them – be it in the area of academics, sports,
                                discipline, leadership and more. The faculty are trained to
                                encourage innovation. Our students are trained to be
                                proficient in learning skills such as analysis,
                                problem-solving, data handling, creative and collaborative
                                skills. We prepare our students to meet global challenges
                                and be good human beings, thereby becoming good citizens
                                of our nation.
                            </p>

                            <p>
                                New Cambridge Public School is affiliated to the CBSE Board,
                                New Delhi, and we follow the CBSE Curriculum.
                            </p>

                        </div>
                    </div>

                </div>
            </section>
        </>
    );
}

export default AboutSchool;
