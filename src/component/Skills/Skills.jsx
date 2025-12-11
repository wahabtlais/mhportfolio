import React from "react";
import node from "../../assets/node.png";
import html from "../../assets/html.svg";
import css from "../../assets/css.svg";
import js from "../../assets/تنزيل.png";
import bootstrap from "../../assets/bootstrap.svg";
import react from "../../assets/react.svg";
import express from "../../assets/expressicon.svg";
import mongo from "../../assets/mongoicon.svg";
import php from "../../assets/phpp.png";
import laravel from "../../assets/laravel.png";
import micro from "../../assets/micro.png";
import Marquee from "react-fast-marquee";

export default function Skills() {
  const skillsData = [
    { id: 1, title: "HTML", image: html },
    { id: 2, title: "CSS", image: css },
    { id: 3, title: "Bootstrap", image: bootstrap },
    { id: 4, title: "JavaScript", image: js },
    { id: 5, title: "React", image: react },
    { id: 6, title: "NodeJS", image: node },
    { id: 7, title: "Express", image: express },
    { id: 8, title: "MongoDB", image: mongo },
    { id: 9, title: "PHP", image: php },
    { id: 10, title: "Laravel", image: laravel },
    { id: 11, title: "Microservice", image: micro },
  ];

  return (
    <div className="bg-black py-28">
      {/* Section Title */}
      <div className="flex justify-center mb-14">
        <div className="flex items-center gap-4">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] px-6 py-2 rounded-md text-white text-xl">
            Skills
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      {/* Marquee */}
      <Marquee gradient={false} speed={55} pauseOnHover>
        {skillsData.map((skill) => (
          <div key={skill.id} className="mx-6 group cursor-pointer select-none">
            {/* Capsule Skill */}
            <div
              className="
                flex items-center gap-3 px-6 py-3
                rounded-full
                bg-[#0a0a13] 
                border border-[#1f1f2e]
                shadow-[0_0_12px_rgba(140,69,255,0.15)]
                group-hover:shadow-[0_0_25px_rgba(147,88,255,0.45)]
                group-hover:border-purple-500
                transition-all duration-500
              "
            >
              <img
                src={skill.image}
                className="w-7 h-7 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
              />
              <span className="text-white text-sm opacity-80 group-hover:text-purple-300 group-hover:opacity-100 transition-all duration-300">
                {skill.title}
              </span>
            </div>
          </div>
        ))}
      </Marquee>
    </div>
  );
}
