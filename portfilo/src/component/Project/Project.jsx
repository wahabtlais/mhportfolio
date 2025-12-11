import React, { useState } from "react";
import { FaLink } from "react-icons/fa";

import img1 from "../../assets/img-1.png";
import img0 from "../../assets/img-0.png";
import img12 from "../../assets/img-13.jpeg";

import img2 from "../../assets/img-2.png";
import img3 from "../../assets/img-3.png";
import img4 from "../../assets/img-4.png";
import img5 from "../../assets/img-5.png";
import img6 from "../../assets/img-6.png";
import img7 from "../../assets/img-7.png";
import img8 from "../../assets/img-8.png";
import img9 from "../../assets/img-9.png";
import img11 from "../../assets/img-11.png";

import img13 from "../../assets/p4.png";
import img14 from "../../assets/p5.png";
import img15 from "../../assets/p6.png";

export default function Project() {
  const [visibleCards, setVisibleCards] = useState(6);

  const showMore = () => setVisibleCards((prev) => prev + 6);
  const showLess = () => setVisibleCards(6);

  // ألوان التكنولوجيز
  const tagColors = {
    // Frontend
    HTML: "from-[#e34c26] to-[#ff7e42]",
    CSS: "from-[#264de4] to-[#4b6eff]",
    Javascript: "from-[#f7df1e] to-[#d1c51a]",
    JavaScript: "from-[#f7df1e] to-[#d1c51a]",

    "React js": "from-[#61dafb] to-[#4fb5d1]",
    React: "from-[#61dafb] to-[#4fb5d1]",

    Nextjs: "from-[#000000] to-[#4b4b4b]",
    "Next js": "from-[#000000] to-[#4b4b4b]",

    "Tailwind CSS": "from-[#38bdf8] to-[#0ea5e9]",
    "tailwind css": "from-[#38bdf8] to-[#0ea5e9]",

    Bootstrap: "from-[#7b4bff] to-[#b18dff]",

    // Backend
    "Node js": "from-[#3c9d41] to-[#2e7d32]",
    Node: "from-[#3c9d41] to-[#2e7d32]",
    PostgreSQL: "from-[#336791] to-[#5689c9]",

    Laravel: "from-[#ff2d20] to-[#ff6b6b]",
    PHP: "from-[#8993be] to-[#586194]",
    Shopify: "from-[#96bf48] to-[#679b32]",
    Liquid: "from-[#d97706] to-[#fbbf24]",

    // Fallback
    default: "from-[#7b4bff] to-[#5a38c9]",
  };

  const getTagColor = (tech) => tagColors[tech] || tagColors.default;

  const cardsData = [
    {
      id: 12,
      image: img13,
      title: "Anwar Hashem Portfolio",
      subtitle:
        "A modern personal portfolio showcasing creative direction, branding, UI/UX, and motion work with smooth transitions.",
      techStack: ["HTML", "CSS", "JavaScript", "Node js"],
      links: [
        {
          href: "https://anwarhashem.com/index.html",
          icon: <FaLink />,
          text: "Visit Site",
        },
      ],
    },
    {
      id: 14,
      image: img15,
      title: "Tastezy",
      subtitle:
        "Food subscription & delivery platform with customizable plans, optimized checkout, and a modern responsive UI.",
      techStack: ["React js", "Node js", "PostgreSQL"],
      links: [
        {
          href: "https://www.tastezy.in/",
          icon: <FaLink />,
          text: "Visit Site",
        },
      ],
    },
    {
      id: 13,
      image: img14,
      title: "Baalbeck Tourism Shop",
      subtitle:
        "E-commerce experience for Lebanese handmade products and cultural souvenirs with smooth browsing and clean layout.",
      techStack: ["React js"],
      links: [
        {
          href: "https://www.baalbecktourismshop.com/en",
          icon: <FaLink />,
          text: "Visit Site",
        },
      ],
    },

    {
      id: 0,
      image: img0,
      title: "football",
      subtitle:
        "Personal football website available in English and Italian, with dedicated sections and contact.",
      techStack: ["React js", "Bootstrap"],
      links: [
        {
          href: "https://asia-bragonzi-two.vercel.app/",
          icon: <FaLink />,
          text: "Visit Site",
        },
      ],
    },
    {
      id: 1,
      image: img1,
      title: "Sheefra",
      subtitle:
        "Tech company landing page built with modern layout, animations, and smooth sections.",
      techStack: ["React js", "Bootstrap"],
      links: [
        {
          href: "https://www.sheefra.io/",
          icon: <FaLink />,
          text: "Visit Site",
        },
      ],
    },
    {
      id: 2,
      image: img12,
      title: "viddy",
      subtitle:
        "Dynamic production house site for animation, photography, videography, and live webcasting.",
      techStack: ["Nextjs", "Tailwind CSS"],
      links: [
        {
          href: "https://viddy-web.vercel.app/",
          icon: <FaLink />,
          text: "Visit Site",
        },
      ],
    },
    {
      id: 3,
      image: img3,
      title: "Odaxperience",
      subtitle:
        "Music company website using Strapi CMS and modern frontend for an immersive media experience.",
      techStack: ["Next js", "Bootstrap"],
      links: [
        {
          href: "https://www.odaxperience.com/",
          icon: <FaLink />,
          text: "Visit Site",
        },
      ],
    },
    {
      id: 4,
      image: img4,
      title: "Eyeverse",
      subtitle:
        "Gaming company website connected to a Laravel CMS, with clean sections and responsive design.",
      techStack: ["React js", "Bootstrap"],
      links: [
        {
          href: "https://theeyeverse.vercel.app/",
          icon: <FaLink />,
          text: "Visit Site",
        },
      ],
    },
    {
      id: 5,
      image: img5,
      title: "Appwell",
      subtitle:
        "Wellness platform in Dubai that integrates AI and NFT experiences (still in active development).",
      techStack: ["Next js", "tailwind css"],
      links: [
        {
          href: "https://appwell.com/",
          icon: <FaLink />,
          text: "Visit Site",
        },
      ],
    },
    {
      id: 6,
      image: img6,
      title: "Watches",
      subtitle:
        "Online watch store with product pages, cart, and a smooth shopping experience.",
      techStack: ["React js", "tailwind css"],
      links: [
        {
          href: "https://cwatches.vercel.app/",
          icon: <FaLink />,
          text: "Visit Site",
        },
      ],
    },
    {
      id: 7,
      image: img7,
      title: "Edu Eats",
      subtitle:
        "Landing page for an educational food concept in Sweden with a clean hero section and CTAs.",
      techStack: ["React js", "tailwind css"],
      links: [
        {
          href: "https://edueats.vercel.app/",
          icon: <FaLink />,
          text: "Visit Site",
        },
      ],
    },
    {
      id: 8,
      image: img8,
      title: "Molequl",
      subtitle:
        "Retirement planning tool that calculates roadmap to retirement with data visualizations and charts.",
      techStack: ["Nextjs", "tailwind css"],
      links: [
        {
          href: "https://molequl.vercel.app/",
          icon: <FaLink />,
          text: "Visit Site",
        },
      ],
    },
    {
      id: 9,
      image: img9,
      title: "Wynk App",
      subtitle:
        "AI chatbot that knows Lebanese restaurants and events, built for a startup.",
      techStack: ["React js", "Bootstrap"],
      links: [
        {
          href: "https://www.wynkapp.org/",
          icon: <FaLink />,
          text: "Visit Site",
        },
      ],
    },
    {
      id: 10,
      image: img11,
      title: "Kedra",
      subtitle:
        "Tech services platform providing different solutions built with a modern full-stack architecture.",
      techStack: ["Node js", "React js"],
      links: [
        {
          href: "https://kedra-website.vercel.app/",
          icon: <FaLink />,
          text: "Visit Site",
        },
      ],
    },
    {
      id: 11,
      image: img2,
      title: "Avene",
      subtitle:
        "Campaign website to promote a new Avene product, showcased across multiple events in the UAE.",
      techStack: ["React js", "Bootstrap"],
      links: [
        {
          href: "https://game.aveneme.com/",
          icon: <FaLink />,
          text: "Visit Site",
        },
      ],
    },
  ];

  return (
    <div className="w-full py-20 bg-black">
      {/* TITLE */}
      <div className="flex justify-center mb-12">
        <span className="w-24 h-[2px] bg-[#1a1443]" />
        <span className="px-6 py-2 text-xl rounded-md bg-[#1a1443] -mt-5 mx-4 text-white">
          Projects
        </span>
        <span className="w-24 h-[2px] bg-[#1a1443]" />
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 gap-10 px-6 sm:grid-cols-2 lg:grid-cols-3 md:px-20">
        {cardsData.slice(0, visibleCards).map((card) => (
          <div
            key={card.id}
            className="relative bg-[#0a0a14] rounded-xl border border-white/10 
              backdrop-blur-md overflow-hidden shadow-xl 
              transition-all duration-500 hover:shadow-[0_0_25px_#7b4bff66] 
              hover:-translate-y-2 hover:border-[#7b4bff]"
          >
            {/* IMAGE */}
            <div className="relative overflow-hidden h-52 group">
              <img
                src={card.image}
                alt={card.title}
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
              />

              {/* OVERLAY BUTTON */}
              <a
                href={card.links[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex items-center justify-center transition-all duration-300 opacity-0 bg-black/70 group-hover:opacity-100"
              >
                <button className="flex items-center gap-2 px-5 py-2 text-white rounded-full shadow-xl bg-gradient-to-r from-pink-500 to-blue-500">
                  {card.links[0].icon} {card.links[0].text}
                </button>
              </a>
            </div>

            {/* CONTENT */}
            <div className="p-5">
              <h3 className="mb-2 text-xl font-semibold text-white">
                {card.title}
              </h3>

              <p className="mb-4 text-sm leading-relaxed text-gray-400">
                {card.subtitle}
              </p>

              {/* TECH TAGS */}
              <div className="flex flex-wrap gap-2 mt-4">
                {card.techStack.map((tech, index) => (
                  <span
                    key={index}
                    className={`px-4 py-1 text-sm rounded-full text-white 
                      bg-gradient-to-r ${getTagColor(tech)} shadow-md 
                      border border-white/10`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* BUTTONS */}
      <div className="flex justify-center gap-6 mt-10">
        {visibleCards === 6 && (
          <button
            onClick={showMore}
            className="px-8 py-3 rounded-full text-white 
              bg-[#0e0e17] 
              border border-[#2f1f6f] 
              hover:border-[#7b4bff]
              hover:text-[#c7b5ff]
              hover:shadow-[0_0_15px_#7b4bff55]
              transition-all duration-300"
          >
            Show More
          </button>
        )}

        {visibleCards > 6 && (
          <button
            onClick={showLess}
            className="px-8 py-3 rounded-full text-white
              bg-[#0e0e17]
              border border-[#2f1f6f]
              hover:border-[#7b4bff]
              hover:text-[#c7b5ff]
              hover:shadow-[0_0_15px_#7b4bff55]
              transition-all duration-300"
          >
            Show Less
          </button>
        )}
      </div>
    </div>
  );
}
