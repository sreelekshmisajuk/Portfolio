import React from "react";
import { GraduationCap, Brain, Code, FileText } from "lucide-react";

interface AboutProps {
  isDarkMode: boolean;
}

const About: React.FC<AboutProps> = ({ isDarkMode }) => {
  return (
    <section
      id="about"
      className={`relative py-20 px-6 lg:px-12 ${isDarkMode ? "bg-gray-950 text-white" : "bg-gray-100 text-gray-800"
        } transition-colors duration-500`}
    >
      {/* Background Accent */}
      <div
        className="absolute top-1/2 transform -translate-y-1/2 opacity-20 lg:opacity-30 hidden md:block"
        style={{
          backgroundImage: `url('/laptop.png')`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          width: "400px",
          height: "400px",
          [isDarkMode ? "left" : "right"]: "0",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl font-extrabold text-center mb-12 tracking-wide uppercase">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* About Text */}
          <div className="space-y-6">
            <p className="text-lg leading-relaxed">
              Passionate about Artificial Intelligence and innovation, with an M.Tech in Computer Science and Engineering specializing in AI and Machine Learning. Experienced in developing intelligent applications across Machine Learning, Deep Learning, Generative AI, LLMs, Retrieval-Augmented Generation (RAG), and AI Agents, alongside Full-Stack Development using Python.
            </p>
            <p className="text-lg leading-relaxed">
              My work spans AI-powered image enhancement, LLM-based applications, RAG pipelines, intelligent AI agents, and IoT-driven automation. With research contributions published in IEEE and Springer, I focus on transforming emerging technologies into practical, scalable, and user-centric solutions.
            </p>

            {/* Download Resume Button */}
            <a
              href="/Sreelekshmi Saju__Resume.pdf"
              download="Sreelekshmi_Saju_Resume.pdf"
              className="inline-flex items-center justify-center px-8 py-3 border-2 rounded-lg transition-all duration-300 
              text-blue-600 border-blue-600 hover:bg-blue-50 dark:text-purple-400 dark:border-purple-400 dark:hover:bg-purple-900"
            >
              <FileText className="w-5 h-5 mr-2" />
              Download Resume
            </a>
          </div>

          {/* Information Cards */}
          <div className="grid grid-cols-2 gap-6">
            {[
              {
                Icon: GraduationCap,
                title: "Education",
                text: "M.Tech in CS (AI & ML)",
                color: "from-blue-500 to-blue-300",
                glow: "shadow-blue-400/50",
              },
              {
                Icon: Brain,
                title: "Expertise",
                text: "AI & Machine Learning, IoT",
                color: "from-purple-500 to-purple-300",
                glow: "shadow-purple-400/50",
              },
              {
                Icon: Code,
                title: "Development",
                text: "Full Stack & IoT",
                color: "from-green-500 to-green-300",
                glow: "shadow-green-400/50",
              },
              {
                Icon: FileText,
                title: "Research",
                text: "IEEE & Springer",
                color: "from-yellow-500 to-yellow-300",
                glow: "shadow-yellow-400/50",
              },
            ].map(({ Icon, title, text, color, glow }, index) => (
              <div
                key={index}
                className={`p-6 rounded-lg border border-transparent bg-opacity-80 backdrop-blur-lg relative overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-xl ${glow}`}
                style={{
                  background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
                }}
              >
                <div className="p-3 rounded-full bg-white/20">
                  <Icon className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-xl font-semibold mt-4 text-white">{title}</h3>
                <p className="text-white/80 mt-2">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

