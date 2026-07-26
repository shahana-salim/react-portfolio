const certifications = [
  "Python Training - IIT Bombay",
  "Java Training - IIT Bombay",
  "PHP Training - IIT Bombay",
  "Linux Training - IIT Bombay",
  "C Programming Training - IIT Bombay",
  "Cloud Computing - IIT Kharagpur (NPTEL)",
];

function Certifications() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-cyan-400 mb-14">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          {certifications.map((item) => (

            <div
              key={item}
              className="rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-6 hover:border-cyan-400 transition"
            >
              {item}
            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;