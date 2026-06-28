import React from 'react';
import { Mail, ExternalLink, Award, GraduationCap, Code, Briefcase, Zap } from 'lucide-react';

export default function Home() {
  return (
    /* PALETTE SYSTEM:
       - Background: #0b0d13 (Deep Slate Charcoal)
       - Primary/Accent: rgb(140, 180, 255) / #8cb4ff (Your custom slate blue)
       - Muted Cards: #131722 (Deep navy-tinted charcoal)
    */
    <div className="min-h-screen bg-[#0b0d13] text-gray-200 font-sans selection:bg-[#8cb4ff] selection:text-black">
      
      {/* HERO SECTION */}
      <header className="max-w-5xl mx-auto px-6 pt-24 pb-16 flex flex-col justify-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-mono text-[#8cb4ff] bg-[#8cb4ff]/10 border border-[#8cb4ff]/20 rounded-full w-fit mb-6 animate-pulse">
          <Zap size={12} /> Available for Full-Time Roles (Graduating May 2026)
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white">
          TIJIL KIRAN
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-gray-400 max-w-3xl font-light">
          Software Engineer & Researcher specializing in <span className="text-[#8cb4ff] font-medium">Spatial Computing</span>, <span className="text-[#8cb4ff] font-medium">Quantum Error Correction</span>, and Full-Stack Systems.
        </p>
        
        {/* Social Links */}
        <div className="flex flex-wrap gap-4 mt-8">
          <a href="mailto:tijilkiran@gmail.com" className="flex items-center gap-2 px-4 py-2 bg-[#131722] hover:bg-[#1a2030] border border-gray-800/60 rounded-lg text-sm text-gray-300 transition-all">
            <Mail size={16} /> tijilkiran@gmail.com
          </a>
          
          {/* Custom SVG LinkedIn (No typescript module conflicts) */}
          <a href="https://linkedin.com/in/tijil-kiran" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-[#131722] hover:bg-[#1a2030] border border-gray-800/60 rounded-lg text-sm text-gray-300 transition-all">
            <svg className="w-4 h-4 fill-current text-gray-300" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            LinkedIn
          </a>

          {/* Custom SVG GitHub (No typescript module conflicts) */}
          <a href="https://github.com/ASTROBOSS" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-[#131722] hover:bg-[#1a2030] border border-gray-800/60 rounded-lg text-sm text-gray-300 transition-all">
            <svg className="w-4 h-4 fill-current text-gray-300" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
            GitHub
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 pb-24 space-y-20">
        
        {/* EDUCATION SECTION */}
        <section>
          <h2 className="text-xs font-mono tracking-widest text-gray-500 uppercase flex items-center gap-2 mb-6">
            <GraduationCap size={16} className="text-[#8cb4ff]" /> Education
          </h2>
          <div className="bg-[#131722] border border-gray-800/40 rounded-2xl p-6 md:p-8 shadow-xl">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
              <div>
                <h3 className="text-xl font-bold text-white">Rutgers University - Honors College</h3>
                <p className="text-gray-400">Bachelor of Science in Computer Science and Math</p>
                <p className="text-sm text-[#8cb4ff] font-mono mt-1">3.9 GPA • Summa Cum Laude</p>
              </div>
              <div className="text-left md:text-right font-mono text-sm text-gray-500">
                <p>New Brunswick, NJ</p>
                <p>Sep 2022 — May 2026</p>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-800/40 text-sm space-y-3 text-gray-400">
              <p><strong className="text-gray-300">Selected Coursework:</strong> Algorithms, Data Structures, Mathematical Physics, Machine Learning, Computer Graphics, Virtual Reality, Computability & Complexity Theory, PDEs, Linear Algebra.</p>
              <p><strong className="text-gray-300">Awards:</strong> James E. Casey Scholarship, Alan Marc Schreiber Scholarship for Mathematics, Highest Honors in CS, High Honors in Math, Phi Beta Kappa.</p>
            </div>
          </div>
        </section>

        {/* TECHNICAL SKILLS CONSOLE */}
        <section>
          <h2 className="text-xs font-mono tracking-widest text-gray-500 uppercase flex items-center gap-2 mb-6">
            <Code size={16} className="text-[#8cb4ff]" /> Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 gap-4 font-mono text-sm">
            <div className="bg-[#131722] border border-gray-800/40 rounded-xl p-5">
              <span className="text-gray-500 text-xs block mb-2">{"// LANGUAGES"}</span>
              <p className="text-gray-300">Python, Java, C#, C++, JavaScript, SQL, LaTeX, HTML/CSS, MATLAB, R, Bash</p>
            </div>
            <div className="bg-[#131722] border border-gray-800/40 rounded-xl p-5">
              <span className="text-gray-500 text-xs block mb-2">{"// TECHNOLOGIES & TOOLS"}</span>
              <p className="text-gray-300">Next.js, React, Node.js, Vercel, GitHub, NumPy, Qiskit, WebGL, MongoDB, .NET Framework, Linux, Blender</p>
            </div>
          </div>
        </section>

        {/* EXPERIENCE & RESEARCH SECTION */}
        <section>
          <h2 className="text-xs font-mono tracking-widest text-gray-500 uppercase flex items-center gap-2 mb-6">
            <Briefcase size={16} className="text-[#8cb4ff]" /> Professional Experience & Research
          </h2>
          <div className="space-y-6">
            
            {/* UPS */}
            <div className="bg-[#131722] border border-gray-800/40 rounded-2xl p-6 relative overflow-hidden group hover:border-[#8cb4ff]/20 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#8cb4ff]/2 rounded-full blur-3xl transition-all group-hover:bg-[#8cb4ff]/5" />
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Software Engineering Intern</h3>
                  <p className="text-[#8cb4ff] font-medium text-sm">United Parcel Service (UPS)</p>
                </div>
                <span className="font-mono text-xs text-gray-500">Jun 2025 — Aug 2025</span>
              </div>
              <ul className="list-custom space-y-2 text-sm text-gray-400">
                <li>Redesigned and deployed .NET-based data workflows in C++ and C# to transition to read-only RFID chips, delivering a <span className="text-white font-medium">67% reduction in RFID costs</span>.</li>
                <li>Developed a Tkinter app centralizing testing environment data into an SQL database, reducing connection access times by <span className="text-white font-medium">approximately 50%</span>.</li>
              </ul>
            </div>

            {/* Spatial Computing Research */}
            <div className="bg-[#131722] border border-gray-800/40 rounded-2xl p-6 relative overflow-hidden group hover:border-[#8cb4ff]/20 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#8cb4ff]/2 rounded-full blur-3xl transition-all group-hover:bg-[#8cb4ff]/5" />
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Undergraduate Researcher</h3>
                  <p className="text-[#8cb4ff] font-medium text-sm">Spatial Computing & Multimodal Sensor Fusion</p>
                </div>
                <span className="font-mono text-xs text-gray-500">June 2026 — Present</span>
              </div>
              <ul className="list-custom space-y-2 text-sm text-gray-400">
                <li>Engineered a low-latency egocentric vision pipeline using <span className="text-white font-medium">Meta&apos;s Project Aria SDK</span>, mapping user gaze onto spatial video frames via synchronized telemetry.</li>
                <li>Integrated Segment Anything Models (SAM) with blur scoring and gaze stability to extract textual assets from real-world scenarios.</li>
              </ul>
            </div>

            {/* Quantum Error Correction */}
            <div className="bg-[#131722] border border-gray-800/40 rounded-2xl p-6 relative overflow-hidden group hover:border-[#8cb4ff]/20 transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#8cb4ff]/2 rounded-full blur-3xl transition-all group-hover:bg-[#8cb4ff]/5" />
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Undergraduate Researcher</h3>
                  <p className="text-[#8cb4ff] font-medium text-sm">Quantum Error Correction</p>
                </div>
                <span className="font-mono text-xs text-gray-500">May 2024 — May 2026</span>
              </div>
              <ul className="list-custom space-y-2 text-sm text-gray-400">
                <li>Created custom quantum gates and tested simulator accuracy for <span className="text-white font-medium">Sdim</span>, a stabilizer state simulator for multi-level quantum systems (qudits), utilizing Cirq and Pytest.</li>
                <li>Coauthored a research paper demonstrating practical applications in Quantum Error Correction (QECC).</li>
              </ul>
            </div>

          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section>
          <h2 className="text-xs font-mono tracking-widest text-gray-500 uppercase flex items-center gap-2 mb-6">
            <Award size={16} className="text-[#8cb4ff]" /> Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* FoodSnap */}
            <div className="bg-[#131722] border border-gray-800/40 rounded-2xl p-6 flex flex-col justify-between group hover:border-[#8cb4ff]/20 transition-all duration-300 shadow-lg">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-white group-hover:text-[#8cb4ff] transition-colors">FoodSnap</h3>
                  <span className="px-2 py-0.5 text-[10px] font-mono font-medium text-[#8cb4ff] bg-[#8cb4ff]/10 border border-[#8cb4ff]/20 rounded-full">
                    Runner-Up @ HackRU 2025
                  </span>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">
                  An OpenAI-powered platform transforming food photographs and raw ingredient inputs into structured recipe configurations using computer vision models and NLP techniques. Designed to lower food waste through personalized recommendation arrays based on current kitchen stock.
                </p>
              </div>
              <div className="flex gap-2 mt-6 font-mono text-xs text-gray-500">
                <span>Next.js</span> • <span>OpenAI API</span> • <span>React</span>
              </div>
            </div>

            {/* StepQuest */}
            <div className="bg-[#131722] border border-gray-800/40 rounded-2xl p-6 flex flex-col justify-between group hover:border-[#8cb4ff]/20 transition-all duration-300 shadow-lg">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-white group-hover:text-[#8cb4ff] transition-colors">StepQuest</h3>
                  <span className="px-2 py-0.5 text-[10px] font-mono font-medium text-gray-400 bg-gray-900/40 border border-gray-800/40 rounded-full">
                    Treasure Hacks
                  </span>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Full-stack gamified application providing users exercise routines formatted as adventure quests. Built an authenticated lifecycle mapping database using the MERN stack to safely capture and log user milestone metrics over time.
                </p>
              </div>
              <div className="flex gap-2 mt-6 font-mono text-xs text-gray-500">
                <span>React</span> • <span>Node.js</span> • <span>MongoDB</span>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-gray-900/60 max-w-5xl mx-auto px-6 py-8 text-center text-xs font-mono text-gray-600 flex flex-col md:flex-row md:justify-between gap-4">
        <p>© {new Date().getFullYear()} Tijil Kiran. All rights reserved.</p>
        <p className="text-gray-500">Built with Next.js & Tailwind CSS. Deployed on Vercel.</p>
      </footer>
    </div>
  );
}