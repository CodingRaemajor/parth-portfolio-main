"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Initialize smooth scroll behavior
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold tracking-tight">Parth Patel</h1>
          <div className="flex items-center gap-6">
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <a href="#projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Projects
            </a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Social Links */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
        <a
          href="https://github.com/CodingRaemajor"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full bg-muted hover:bg-accent flex items-center justify-center transition-all hover:scale-110"
          aria-label="GitHub"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.799 8.205 11.387.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.744.082-.729.082-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.997.108-.775.42-1.305.763-1.605-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.467-2.381 1.235-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23.96-.267 1.98-.4 3-.403 1.02.003 2.04.136 3 .403 2.29-1.552 3.3-1.23 3.3-1.23.654 1.653.243 2.873.12 3.176.77.84 1.23 1.91 1.23 3.221 0 4.61-2.807 5.625-5.48 5.922.43.372.823 1.102.823 2.222v3.293c0 .32.216.69.825.575C20.565 21.796 24 17.298 24 12c0-6.63-5.373-12-12-12z"
            />
          </svg>
        </a>
        <a
          href="https://www.linkedin.com/in/parth-patel-4036272a4/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full bg-muted hover:bg-accent flex items-center justify-center transition-all hover:scale-110"
          aria-label="LinkedIn"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.3c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.3h-3v-5.6c0-1.337-.026-3.063-1.867-3.063-1.868 0-2.154 1.459-2.154 2.963v5.7h-3v-10h2.881v1.367h.041c.401-.762 1.379-1.563 2.839-1.563 3.036 0 3.6 2.001 3.6 4.602v5.594z" />
          </svg>
        </a>
      </div>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-start justify-center px-6 md:px-12 lg:px-24 max-w-7xl mx-auto pt-20">
        <div className="space-y-6 max-w-3xl">
          <p className="text-sm text-muted-foreground uppercase tracking-wider">Software Engineer</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-balance">
            Parth Patel
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed text-pretty">
            I build intelligent systems that solve real-world problems — from AI-powered solutions to secure applications.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="/PARTH PATEL.pdf"
              download
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/80 transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6">About Me</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I am a passionate Computer Science student at the University of Regina, specializing in software engineering with a strong focus on artificial intelligence, machine learning, and cybersecurity.
              </p>
              <p>
                I thrive on building intelligent systems that solve real-world problems — from AI-powered health solutions and secure chatbots to automation tools and real-time analytics platforms.
              </p>
              <p>
                With hands-on experience in full-stack development, cloud tools (like AWS), and frameworks such as Streamlit, Flask, and Salesforce Agentforce, I bring both technical skill and creative thinking to every project.
              </p>
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Education</h3>
              <p className="text-lg">University of Regina</p>
              <p className="text-muted-foreground">Computer Science, Software Engineering</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Focus Areas</h3>
              <div className="flex flex-wrap gap-2">
                {["Artificial Intelligence", "Machine Learning", "Cybersecurity", "Full Stack Development", "Cloud Computing"].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-muted rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 md:px-12 lg:px-24 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">Selected Work</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "RAG Crawler",
                description: "Advanced web crawler with RAG capabilities for intelligent data extraction and semantic search across documentation.",
                tags: ["Python", "RAG", "NLP"],
              },
              {
                title: "MediLink AI",
                description: "Health alert system for rural areas using AWS, Streamlit, and SNS for real-time medical notifications.",
                tags: ["AWS", "Streamlit", "Healthcare"],
              },
              {
                title: "FraudGuardAI",
                description: "Phishing detection chatbot built using Salesforce Agentforce for banking security.",
                tags: ["Salesforce", "Security", "AI"],
              },
              {
                title: "Askian AI",
                description: "AI-powered chatbot that answers questions and explains content using a custom RAG pipeline.",
                tags: ["RAG", "NLP", "Chatbot"],
              },
              {
                title: "IoT Anomaly Detector",
                description: "Real-time dashboard using ML to detect unusual sensor behavior in IoT systems.",
                tags: ["ML", "IoT", "Analytics"],
              },
              {
                title: "Deepfake Face Swap",
                description: "Real-time face swap tool with seamless blending and live Streamlit preview.",
                tags: ["CV", "Deep Learning", "Streamlit"],
              },
              {
                title: "UnknownAI",
                description: "Knowledge-based chatbot using Flask, JSON intents and context awareness.",
                tags: ["Flask", "AI", "Backend"],
              },
              {
                title: "Offklass",
                description: "Offline-first learning app for Grades 3–11 with videos, flashcards, quizzes, and an AI tutor.",
                tags: ["Education", "AI", "Mobile"],
              },
              {
                title: "Reddit Bot",
                description: "Automated Reddit posting system using their public API for content management.",
                tags: ["Python", "API", "Automation"],
              },
            ].map((project, index) => (
              <div
                key={index}
                className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover:shadow-lg"
              >
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-1 bg-muted rounded text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold mb-6">Let's Connect</h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <a
                href="mailto:iparth2166@gmail.com"
                className="text-lg hover:text-primary transition-colors"
              >
                iparth2166@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
