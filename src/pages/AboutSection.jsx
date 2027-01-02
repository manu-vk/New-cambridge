import Announcementcard from "./AnnouncementCard";
function AboutSection() {
    return (
        <section className="w-full px-5 pb-20"
            style={{ minHeight: "800px" }}>

            <div
                className="max-w-7xl mx-auto text-center"
                style={{ marginTop: "20px" }}
            >

                <p className="text-blue-500 uppercase tracking-widest text-sm mb-3">
                    About Us
                </p>

                <h2
                    className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800"
                    style={{ marginBottom: "40px" }}
                >
                    <span className="text-orange-500">New Cambridge</span> Public School
                </h2>

                <div
                    style={{
                        maxWidth: "1000px",
                        margin: "0 auto",
                        textAlign: "center",
                        color: "#4B5563",
                        fontSize: "18px",
                        lineHeight: "2",
                    }}
                >
                    <p style={{ marginBottom: "24px" }}>
                        New Cambridge Public School is running under the aegis of
                        Shree Revannasiddeshwara Educational and Rural Development
                        Trust, which was established in 2002. It has established
                        many institutions under the able guidance of Mr. B. C. Mohan,
                        President of New Cambridge Public School.
                    </p>

                    <p>
                        New Cambridge Public School is a vibrant learning community
                        where students are provided with high-quality education that
                        has breadth, depth, opportunity and is holistic in its
                        preparation for post-school future.
                    </p>
                </div>

            </div>
            <div className="w-full  flex justify-center">
                <Announcementcard />
            </div>

        </section>
    );
}

export default AboutSection;