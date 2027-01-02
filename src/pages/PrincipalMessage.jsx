
import bookpage from "../assets/bookpage.jpg";

function PrincipalMessage() {
  return (
    <div className="w-full">
      <section
        className="w-full h-[300px] md:h-[400px] bg-cover bg-center relative flex items-center justify-center"
        style={{ backgroundImage: `url(${bookpage})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <h1 className="relative z-10 text-4xl md:text-6xl font-bold text-white text-center">
          Principal's Message
        </h1>
      </section>

      <section className="max-w-7xl mx-auto py-20 px-5">
        <div className="max-w-4xl mx-auto bg-gray-50 p-8 md:p-12 rounded-2xl">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            A Message from the Principal
          </h2>
          <p className="text-gray-600 text-lg leading-8">
            Dear Parents and Students, welcome to New Cambridge Public
            School. We believe that education is not only about academic
            success but also about building character, confidence and
            responsibility. Together, let us create a bright future for
            every learner.
          </p>
          <p className="mt-8 font-bold text-gray-800">Principal</p>
          <p className="text-gray-500">New Cambridge Public School</p>
        </div>
      </section>
    </div>
  );
}

export default PrincipalMessage;
