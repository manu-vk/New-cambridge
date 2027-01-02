import { ExternalLink } from "lucide-react";
import { events } from "../data/navigation";

function LatestEvents() {
    return (
        <section className="w-full h-[300px] bg-[#172B4D] text-white overflow-hidden py-8 mt-[40px] mb-[30px]">

            {/* Heading */}
            <div className="max-w-7xl mx-auto px-6 mb-8">
                <h2 className="text-2xl md:text-3xl font-bold">
                    Latest Events
                </h2>

            </div>

            {/* Moving Events */}
            <div className="w-full overflow-hidden">
                <div className="flex w-max animate-event-scroll hover:[animation-play-state:paused]">

                    {[...events, ...events].map((event, index) => (
                        <div
                            key={index}
                            className="w-[300px] md:w-[380px] px-8 border-r border-white/40"
                        >


                            <h3 className="text-xl text-blue-400  font-bold mb-3">
                                {event.title}
                            </h3>

                            <p className="text-white/80 text-sm leading-6 mb-4">
                                {event.description}
                            </p>

                            <button
                                className="group flex items-center justify-center gap-2
             w-9 hover:w-32 h-9
             bg-white text-[#172B4D]
             rounded-full overflow-hidden
             transition-all duration-300
             hover:bg-white"
                            >
                                <ExternalLink size={18} className="shrink-0" />

                                <span className="hidden group-hover:inline-block text-sm font-semibold whitespace-nowrap">
                                    Learn More
                                </span>
                            </button>
                        </div>
                    ))}

                </div>
            </div>

        </section>
    );
}

export default LatestEvents;
