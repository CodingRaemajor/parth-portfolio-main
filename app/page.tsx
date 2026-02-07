"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Initialize AOS animations if needed
    if (typeof window !== "undefined") {
      import("aos").then((AOS) => {
        AOS.init({
          duration: 1000,
          once: true,
        });
      });
    }
  }, []);

  return (
    <div className="min-h-screen text-white font-sans relative overflow-x-hidden">
      {/* Animated Background */}
      <div
        className="fixed inset-0 -z-10"
        style={{
          background: "linear-gradient(-45deg, #0f172a, #1e293b, #0c4a6e, #1e293b, #1e40af, #f97316)",
          backgroundSize: "400% 400%",
          animation: "gradient 15s ease infinite",
        }}
      />
      
      {/* Twinkling Stars Background */}
      <div
        className="fixed inset-0 -z-10 opacity-30"
        style={{
          background: "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><circle cx=\"50\" cy=\"50\" r=\"1\" fill=\"rgba(255,255,255,0.1)\"/></svg>') repeat",
          animation: "twinkle 3s ease-in-out infinite alternate",
        }}
      />

      {/* Social Links */}
      <div className="w-full flex justify-end p-6 space-x-4 absolute top-0 right-0 z-50">
        {/* GitHub Icon */}
        <a
          href="https://github.com/CodingRaemajor"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-300 hover:text-blue-400 transition duration-300 transform hover:scale-110"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.799 8.205 11.387.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.744.082-.729.082-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.997.108-.775.42-1.305.763-1.605-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.467-2.381 1.235-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23.96-.267 1.98-.4 3-.403 1.02.003 2.04.136 3 .403 2.29-1.552 3.3-1.23 3.3-1.23.654 1.653.243 2.873.12 3.176.77.84 1.23 1.91 1.23 3.221 0 4.61-2.807 5.625-5.48 5.922.43.372.823 1.102.823 2.222v3.293c0 .32.216.69.825.575C20.565 21.796 24 17.298 24 12c0-6.63-5.373-12-12-12z"
            />
          </svg>
        </a>

        {/* LinkedIn Icon */}
        <a
          href="https://www.linkedin.com/in/parth-patel-4036272a4/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-300 hover:text-blue-400 transition duration-300 transform hover:scale-110"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.3c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.3h-3v-5.6c0-1.337-.026-3.063-1.867-3.063-1.868 0-2.154 1.459-2.154 2.963v5.7h-3v-10h2.881v1.367h.041c.401-.762 1.379-1.563 2.839-1.563 3.036 0 3.6 2.001 3.6 4.602v5.594z" />
          </svg>
        </a>
      </div>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center p-6 relative">
        <div style={{ animation: "bounceIn 1s ease-out" }}>
          <h1
            className="text-5xl font-extrabold mb-4"
            style={{
              textShadow: "2px 2px 8px rgba(0,0,0,0.4), 0 0 10px rgba(30, 64, 175, 0.5)",
            }}
          >
            Parth Patel
          </h1>
          <p
            className="text-lg text-gray-300 mb-6"
            style={{
              color: "#f97316",
              textShadow: "0 0 5px #f97316, 0 0 10px #f97316, 0 0 15px #f97316",
            }}
          >
            Software Engineering Student • AI & Cybersecurity Enthusiast
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/PARTH PATEL.pdf"
              download
              className="px-6 py-2 rounded-lg font-semibold transition hover:scale-105"
              style={{
                background: "rgba(255, 255, 255, 0.1)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                backdropFilter: "blur(10px)",
                animation: "pulse-glow 2s infinite",
              }}
            >
              📄 Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        className="p-8 bg-gray-800 bg-opacity-40"
        style={{ animation: "slideInLeft 1s ease-out" }}
      >
        <div className="max-w-3xl mx-auto">
          <h2
            className="text-3xl font-semibold mb-4 border-b border-blue-500 pb-2"
            style={{
              color: "#f97316",
              textShadow: "0 0 5px #f97316, 0 0 10px #f97316, 0 0 15px #f97316",
            }}
          >
            About Me
          </h2>
          <p className="text-gray-300 leading-relaxed text-lg">
            I am a passionate and driven Computer Science student at the University of Regina,
            specializing in software engineering with a strong focus on artificial intelligence,
            machine learning, and cybersecurity. <br />
            <br />
            I thrive on building intelligent systems that solve real-world problems — from
            AI-powered health solutions and secure chatbots to automation tools and real-time
            analytics platforms. I am deeply interested in the intersection of AI and cybersecurity,
            and I actively explore ways to leverage modern technology to enhance digital safety and
            efficiency. <br />
            <br />
            With hands-on experience in full-stack development, cloud tools (like AWS), and
            frameworks such as Streamlit, Flask, and Salesforce Agentforce, I bring both technical
            skill and creative thinking to every project. Whether it's building scalable applications
            or researching cutting-edge tech, I am committed to turning innovative ideas into
            impactful digital experiences.
          </p>
          <p
            className="text-blue-400 italic mt-4 text-center text-lg"
            style={{
              textShadow: "2px 2px 8px rgba(0,0,0,0.4), 0 0 10px rgba(30, 64, 175, 0.5)",
            }}
          >
            "I don't just write code — I engineer solutions that think, protect, and evolve."
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section className="p-8">
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-3xl font-semibold mb-6 border-b border-orange-500 pb-2"
            style={{
              color: "#f97316",
              textShadow: "0 0 5px #f97316, 0 0 10px #f97316, 0 0 15px #f97316",
            }}
          >
            Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "MediLink AI",
                description: "Health alert system for rural areas using AWS, Streamlit, SNS.",
              },
              {
                title: "FraudGuardAI",
                description:
                  "Phishing detection chatbot built using Salesforce Agentforce for banking security.",
              },
              {
                title: "UnknownAI",
                description:
                  "Knowledge-based chatbot using Flask, JSON intents and context awareness.",
              },
              {
                title: "IoT Anomaly Detector",
                description:
                  "Real-time dashboard using ML to detect unusual sensor behavior in IoT systems.",
              },
              {
                title: "Reddit Bot",
                description: "My first Python project — automated Reddit posting using their public API.",
              },
              {
                title: "Deepfake Face Swap",
                description:
                  "Real-time face swap tool with seamless blending and live Streamlit preview.",
              },
              {
                title: "Askian AI",
                description:
                  "AI-powered chatbot that answers questions and explains content using a custom RAG pipeline.",
              },
              {
                title: "Offklass",
                description:
                  "Offline-first learning app for Grades 3–11 with videos, flashcards, quizzes, and an AI tutor.",
              },
            ].map((project, index) => (
              <div
                key={index}
                className="bg-gray-800 bg-opacity-40 p-4 rounded-xl shadow-lg transition hover:scale-105"
                style={{
                  animation: `float 3s ease-in-out infinite ${index * 0.1}s`,
                }}
              >
                <h3 className="text-xl font-semibold mb-2 text-blue-300">{project.title}</h3>
                <p className="text-gray-300">{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="p-8 bg-gray-800 bg-opacity-40">
        <div className="max-w-3xl mx-auto text-center" style={{ animation: "bounceIn 1s ease-out" }}>
          <h2
            className="text-3xl font-semibold mb-4 border-b border-green-500 pb-2"
            style={{
              color: "#f97316",
              textShadow: "0 0 5px #f97316, 0 0 10px #f97316, 0 0 15px #f97316",
            }}
          >
            Contact Me
          </h2>
          <p className="text-gray-300 mb-4">
            📧{" "}
            <a
              href="mailto:iparth2166@gmail.com"
              className="underline text-blue-400 hover:text-orange-400 transition"
            >
              iparth2166@gmail.com
            </a>
          </p>
          <p className="text-gray-300">Let's collaborate or just say hi!</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-500 py-6">
        © 2025 Parth Patel. All rights reserved.
      </footer>
    </div>
  );
}
