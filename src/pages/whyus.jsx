
import "../index.css";
import educationIcon from "../assets/student-life-icon-1.png";
import skillIcon from "../assets/student-life-icon-2.png";
import wellbeingIcon from "../assets/student-life-icon-3.png";

const features = [
    {
        icon: educationIcon,
        title: "Educational Excellence",
        description: "A good quality education is one that provides all learners with capabilities they require to become economically productive, develop sustainable livelihoods",
        bg: "bg-[#4169A1]",
    },
    {
        icon: skillIcon,
        title: "Skill Development",
        description: "Skill development helps build a strong foundation for students at the school level. It helps build self-esteem, confidence, and leadership skills. It develops problem-solving skills and collaboration.",
        bg: "bg-orange-500",
    },
    {
        icon: wellbeingIcon,
        title: "Personal Well Being",
        description: "Wellness is a presence of well-being and the culmination of life and healthy habits, it's not the absence of disease or illness.",
        bg: "bg-red-500",
    },
];

function WhyUs() {
    return (
        <section className="w-full py-20 px-5">

            <div className="max-w-7xl mx-auto text-center">

                <p className="text-blue-500 uppercase tracking-widest text-sm mb-3">
                    Why Choose Us
                </p>

                <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                    Why <span className="text-orange-500">New Cambridge Public School?</span>
                </h2>

                <p className="text-gray-600 text-lg leading-8 max-w-4xl mx-auto">
                    At New Cambridge Public School, we believe every child
                    deserves an opportunity to learn, grow and succeed.
                    We provide a supportive learning environment that
                    encourages academic excellence, creativity and
                    personal development.
                </p>

                {/* Feature Cards */}
                {/* Feature Cards */}
                <div className="why-cards">
    {features.map((feature, index) => (
        <div
            className={`why-card ${feature.bg} text-white`}
            key={index}
        >
            <img
                src={feature.icon}
                alt={feature.title}
                className="w-[75px] h-[75px] object-contain mx-auto mb-6"
            />

            <h3 className="text-white">{feature.title}</h3>

            <p className="text-white">{feature.description}</p>
        </div>
    ))}
</div>

            </div>

        </section>
    );
}

export default WhyUs;
