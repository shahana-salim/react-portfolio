import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-24 px-6">

      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-4xl font-bold text-cyan-400 mb-8">
          Contact
        </h2>

        <p className="text-gray-400 mb-10">
          Feel free to connect with me through any of the platforms below.
        </p>

        <div className="flex justify-center gap-8 text-3xl">

          <a
            href="https://github.com/shahana-salim"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="hover:text-cyan-400 transition" />
          </a>

          <a
            href="https://www.linkedin.com/in/shahana-salim/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="hover:text-cyan-400 transition" />
          </a>

          {/* <a href="mailto:shahana8281@gmail.com">
            <FaEnvelope className="hover:text-cyan-400 transition" />
          </a> */}
          <a
            href="https://mail.google.com/mail/?view=cm&to=shahana8281@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaEnvelope className="hover:text-cyan-400 transition" />
          </a>

        </div>

      </div>

    </section>
  );
}

export default Contact;