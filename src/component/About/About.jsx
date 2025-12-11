import Lottie from "lottie-react";
import Anima from "../../assets/about.json";
import Photo3 from "../../assets/Photo3.jpg";
import Photofrom2 from "../../assets/Photofrom2.jpg";
import Photofrom from "../../assets/Photofrom.jpg";

export default function About() {
  const projects = [
    {
      id: 1,
      technologies: "Cisco CNNA",
      image: Photo3,
      github:
        "https://drive.google.com/file/d/1RfRm4e1BvPfWLNjqJiS2dPRr264imsyt/view",
    },
    {
      id: 2,
      technologies: "Proffesional Web developper Certficate",
      image: Photofrom2,
      github:
        "https://drive.google.com/file/d/1RcNObzyTeumvbOwKyvOIkrN9Sx6hkWlm/view",
    },
    {
      id: 3,
      technologies: "bachelor's degree",
      image: Photofrom,
      github:
        "https://drive.google.com/file/d/1Ra6P_7IHRCo3-xVGA4mbMjl6AY_B-9rM/view",
    },
  ];

  return (
    <>
      {/* ================= ABOUT SECTION ================= */}
      <div className="relative py-24 overflow-hidden text-white bg-black">
        <div className="container px-8 mx-auto md:px-16 lg:px-24">
          {/* MAIN TITLE */}
          <h2 className="mb-20 text-4xl font-extrabold tracking-wide text-center text-transparent md:text-5xl bg-gradient-logo bg-clip-text">
            About Me
          </h2>

          {/* FLEX ROW */}
          <div className="flex flex-col items-center gap-16 md:flex-row">
            {/* LEFT SIDE */}
            <div className="flex-1 max-w-xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#83dbff]">
                Who I am?
              </h2>

              <p
                className="
    text-[15.5px] md:text-[16.5px] 
    leading-8  
    text-gray-300/90
    tracking-wide
    max-w-[95%]
    font-light
    [text-shadow:0_0_6px_rgba(123,75,255,0.18)]
  "
              >
                My name is Mhamad. I am a full-stack developer with a strong
                passion for solving complex problems, learning modern
                technologies, and building clean, high-performance web
                applications. I enjoy exploring new tools, improving my skills,
                and working on meaningful projects that match my interests and
                creativity.
              </p>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex justify-center flex-1">
              <div className="w-[280px] md:w-[350px] lg:w-[420px]">
                <Lottie animationData={Anima} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= CERTIFICATES ================= */}
      <div className="py-20 bg-gradient-to-b from-[#07070d] to-black text-white">
        <div className="container px-8 mx-auto md:px-16 lg:px-24">
          <h2 className="mb-20 text-4xl font-extrabold tracking-wide text-center text-transparent md:text-5xl bg-gradient-logo bg-clip-text">
            Certificates
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-14">
            {projects.map((project) => (
              <div
                key={project.id}
                className="relative group rounded-2xl p-[2px]
          bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 
          shadow-[0_0_25px_rgba(117,62,255,0.3)] 
          hover:shadow-[0_0_40px_rgba(117,62,255,0.5)]
          transition-all duration-500"
              >
                {/* INNER CARD */}
                <div className="p-6 transition border bg-black/70 backdrop-blur-xl rounded-2xl border-white/10 group-hover:bg-black/60">
                  {/* IMAGE */}
                  <div
                    className="overflow-hidden rounded-xl shadow-lg 
              group-hover:shadow-purple-400/30 group-hover:scale-[1.02]
              transition-all duration-500"
                  >
                    <img
                      src={project.image}
                      alt="certificate"
                      className="object-cover w-full h-60"
                    />
                  </div>

                  {/* TECHNOLOGY BADGE */}
                  <div className="mt-4">
                    <span className="inline-block px-4 py-1 text-sm tracking-wide text-purple-300 border rounded-full bg-white/10 border-white/20">
                      {project.technologies}
                    </span>
                  </div>

                  {/* BUTTON */}
                  <div className="flex justify-end mt-6">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2 font-medium text-white transition-all duration-300 rounded-full shadow-md bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105"
                    >
                      View
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.8"
                        stroke="currentColor"
                        className="w-5 h-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
