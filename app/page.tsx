
'use client';

import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './components/LanguageProvider';
import TypedText from './components/TypedText';

// Lazy load the heavy Interactive Terminal component
const LazyTerminal = React.lazy(() => import('./components/Terminal'));

// Nice terminal-style loading fallback
const TerminalLoading = () => (
  <div className="glass-card max-w-3xl mx-auto">
    <div className="terminal-header">
      <div className="terminal-dot bg-[#ff5f57]" />
      <div className="terminal-dot bg-[#febc2e]" />
      <div className="terminal-dot bg-[#28c840]" />
      <span className="ml-auto text-xs text-[#8b949e] font-mono">Loading terminal...</span>
    </div>
    <div className="terminal-body h-64 flex items-center justify-center text-[#8b949e]">
      <span className="animate-pulse">Initializing developer console █</span>
    </div>
  </div>
);

// Professional terminal-styled skill row with premium animated progress
const TerminalSkill = ({ name, level, delay = 0 }: { name: string; level: number; delay?: number }) => (
  <div className="terminal-skill">
    <span className="terminal-skill-name font-mono">{name}</span>
    <div className="terminal-skill-bar">
      <motion.div
        className="terminal-skill-fill"
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{
          duration: 1.1,
          ease: [0.22, 1, 0.36, 1],
          delay: delay * 0.08
        }}
      />
    </div>
    <span className="font-mono text-[#3fb950] w-10 text-right">{level}%</span>
  </div>
);

// High-quality terminal-style project card with premium hover
const TerminalProject = ({
  title,
  description,
  tags,
  path,
  index = 0,
}: {
  title: string;
  description: string;
  tags: string[];
  path: string;
  index?: number;
}) => (
  <motion.div
    whileHover={{
      scale: 1.015,
      y: -4,
      transition: { duration: 0.2, ease: [0.23, 1, 0.32, 1] }
    }}
    className="glass-card group"
    style={{
      boxShadow: "0 0 0 1px rgba(88, 166, 255, 0.08)"
    }}
  >
    <div className="terminal-header text-xs transition-colors group-hover:bg-[#1c212b]">
      <span className="text-[#8b949e] group-hover:text-[#a5d6ff] transition-colors">{path}</span>
    </div>
    <div className="terminal-body py-5">
      <div className="terminal-project">
        <div className="terminal-project-header text-base mb-1 group-hover:text-[#58a6ff] transition-colors">
          {title}
        </div>
        <p className="text-[#8b949e] text-[13px] leading-snug mb-3">{description}</p>
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="px-2 py-px bg-[#21262d] text-[#a5d6ff] text-[10px] rounded font-mono
                         group-hover:bg-[#1c212b] group-hover:text-[#58a6ff] transition-all duration-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);

export default function Home() {
  const { t, language, isRTL } = useLanguage();

  // Premium, terminal-themed animation variants
  const sectionVariant = {
    hidden: {
      opacity: 0,
      y: 60,
      filter: "blur(6px)",
      scale: 0.985
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      scale: 1,
      transition: {
        duration: 0.75,
        ease: [0.21, 0.92, 0.3, 1] as [number, number, number, number]
      }
    }
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.07,
        delayChildren: 0.05,
      }
    }
  };

  return (
    <main className="relative bg-white dark:bg-[#0d1117] text-gray-900 dark:text-[#c9d1d9]" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* HERO — Professional Terminal Intro (bilingual) */}
      <section className="min-h-screen flex items-center justify-center px-4 pt-16 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 dark:from-blue-500/10 dark:via-transparent dark:to-cyan-500/10" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/5 rounded-full blur-3xl" />

        <div className="w-full max-w-5xl relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.21, 0.92, 0.3, 1] }}
            className="glass-card mb-8"
          >
            <div className="terminal-header">
              <div className="terminal-dot bg-[#ff5f57]" />
              <div className="terminal-dot bg-[#febc2e]" />
              <div className="terminal-dot bg-[#28c840]" />
              <span className="ml-auto text-[10px] text-[#8b949e] font-mono">~/portfolio — zsh</span>
            </div>
            <div className="terminal-body py-8 text-lg md:text-xl">
              <div className="mb-1 text-[#58a6ff]">$ whoami</div>
              <div className="mb-6 text-2xl md:text-4xl font-semibold tracking-tight">
                {t.fullName} <span className="text-[#3fb950]">| {t.title}</span>
                <div className="text-base md:text-xl text-[#8b949e] mt-1">{t.company}</div>
              </div>

              <div className="mb-1 text-[#58a6ff]">$ cat tagline.txt</div>
              <div className="h-9 text-[#c9d1d9]">
                <TypedText strings={t.hero.tagline} typeSpeed={55} backSpeed={35} loop />
              </div>

              <div className="mt-8 flex flex-wrap gap-3 text-sm">
                <a href="#terminal" className="btn-primary">
                  {t.hero.ctaTerminal} →
                </a>
                <a href="#projects" className="btn-secondary">
                  {t.hero.ctaProjects}
                </a>
                <a href="/exam/" className="exam-fab !static !transform-none">
                  🎯 Skill Assessment
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTERACTIVE TERMINAL — Now at the top (professional commands) */}
      <section id="terminal" className="section-container pt-8 pb-16">
        <motion.div
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 text-xs tracking-[3px] text-[#58a6ff] font-mono">
              DEVELOPER CONSOLE
            </div>
            <h2 className="text-2xl md:text-3xl font-semibold mt-1">
              {language === 'fa' ? 'ترمینال تعاملی' : 'Interactive Terminal'}
            </h2>
            <p className="text-[#8b949e] text-sm mt-1">
              {language === 'fa' ? 'دستورات حرفه‌ای را امتحان کنید' : 'Try professional commands. It actually works.'}
            </p>
          </div>

          <Suspense fallback={<TerminalLoading />}>
            <LazyTerminal />
          </Suspense>
        </motion.div>
      </section>

      {/* ABOUT — Bilingual Terminal README (lazy reveal) */}
      <section id="about" className="section-container pt-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl mx-auto"
        >
          <div className="section-header">
            <div className="section-badge">ABOUT</div>
            <h2 className="section-title">{language === 'fa' ? 'درباره من' : 'About Me'}</h2>
            <p className="section-subtitle">{language === 'fa' ? 'مسیر حرفه‌ای و تجربیات من' : 'Professional journey and experience'}</p>
          </div>

          <div className="flex items-center gap-2 mb-6 px-1">
            <span className="text-[#58a6ff] font-mono">$</span>
            <span className="text-[#8b949e] font-mono">cat ~/README.md</span>
          </div>

          <div className="glass-card">
            <div className="terminal-body text-[15px] leading-relaxed">
              <p className="mb-4">{t.about.bio}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 text-sm font-mono text-[#8b949e] mt-6 pt-4 border-t border-gray-800">
                <div className="flex items-center gap-2"><span className="text-[#3fb950]">▹</span>{t.about.stats.experience}</div>
                <div className="flex items-center gap-2"><span className="text-[#3fb950]">▹</span>{t.about.stats.projects}</div>
                <div className="flex items-center gap-2"><span className="text-[#58a6ff]">◈</span>React • Next.js • Node.js • Python</div>
                <div className="flex items-center gap-2"><span className="text-[#58a6ff]">◈</span>FinTech • AI • Banking Systems</div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SKILLS — Bilingual Terminal progress (lazy reveal) */}
      <section id="skills" className="section-container pt-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl mx-auto"
        >
          <div className="section-header">
            <div className="section-badge">SKILLS</div>
            <h2 className="section-title">{language === 'fa' ? 'مهارت‌های فنی' : 'Technical Skills'}</h2>
            <p className="section-subtitle">{language === 'fa' ? 'تکنولوژی‌ها و ابزارهایی که با آن‌ها کار می‌کنم' : 'Technologies and tools I work with'}</p>
          </div>

          <div className="mb-6 px-1 flex items-center gap-2 text-sm">
            <span className="text-[#58a6ff] font-mono">$</span>
            <span className="text-[#8b949e] font-mono">{t.skills.command}</span>
          </div>

          <div className="glass-card">
            <div className="terminal-body">
              {t.skills.items.map((skill, index) => (
                <TerminalSkill
                  key={index}
                  name={skill.name}
                  level={skill.level}
                  delay={index}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* PROJECTS — Real 4 projects, fully bilingual (lazy reveal) */}
      <section id="projects" className="section-container pt-4">
        <motion.div
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="max-w-6xl mx-auto"
        >
          <div className="section-header mb-8">
            <div className="section-badge">PROJECTS</div>
            <h2 className="section-title">{language === 'fa' ? 'پروژه‌های منتخب' : 'Featured Projects'}</h2>
            <p className="section-subtitle">{t.projects.subtitle}</p>
          </div>

          <div className="flex items-center justify-between mb-6 px-1">
            <div>
              <span className="text-[#58a6ff] font-mono text-sm">$ </span>
              <span className="text-white font-semibold">{t.projects.command}</span>
            </div>
            <a href="#terminal" className="text-xs text-[#8b949e] hover:text-white font-mono">
              {language === 'fa' ? 'یا از ترمینال استفاده کنید ↑' : 'or use the terminal ↑'}
            </a>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {t.projects.items.map((project, index) => (
              <TerminalProject
                key={index}
                index={index}
                path={`~/projects/${project.slug}`}
                title={project.title}
                description={project.description}
                tags={project.tags}
              />
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* CONTACT — Real info + bilingual (lazy reveal) */}
      <section id="contact" className="section-container">
        <motion.div
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <div className="section-header mb-8">
            <div className="section-badge">CONTACT</div>
            <h2 className="section-title">{language === 'fa' ? 'تماس با من' : 'Get In Touch'}</h2>
            <p className="section-subtitle">{t.contact.subtitle}</p>
          </div>

          <div className="mb-4 px-1">
            <span className="font-mono text-sm text-[#58a6ff]">$ </span>
            <span className="text-[#8b949e]">ssh contact@hossein</span>
          </div>

          <div className="glass-card">
            <div className="terminal-body">
              <div className="mb-6 text-sm">{t.contact.info}</div>

              <form
                action="https://formsubmit.co/hosseindotnet@gmail.com"
                method="POST"
                className="space-y-4 font-mono text-sm"
              >
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#8b949e] mb-1 text-xs">{t.contact.form.name}</label>
                    <input name="name" required className="w-full bg-[#0d1117] border border-gray-800 rounded px-3 py-2 focus:border-[#58a6ff] outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[#8b949e] mb-1 text-xs">{t.contact.form.email}</label>
                    <input type="email" name="email" required className="w-full bg-[#0d1117] border border-gray-800 rounded px-3 py-2 focus:border-[#58a6ff] outline-none transition-colors" />
                  </div>
                </div>

                <div>
                  <label className="block text-[#8b949e] mb-1 text-xs">{t.contact.form.message}</label>
                  <textarea name="message" rows={4} required className="w-full bg-[#0d1117] border border-gray-800 rounded px-3 py-2 focus:border-[#58a6ff] outline-none resize-y transition-colors" />
                </div>

                <button type="submit" className="btn-primary w-full justify-center">
                  {t.contact.form.send} →
                </button>
              </form>

              <div className="mt-6 pt-4 border-t border-gray-800 text-xs text-[#8b949e] space-y-1">
                <div>📧 hosseindotnet@gmail.com</div>
                <div className="flex flex-wrap gap-x-3">
                  <a href="https://t.me/hosseindotnet" target="_blank" className="hover:text-[#58a6ff]">📱 Telegram</a>
                  <a href="https://github.com/hosseindotnet" target="_blank" className="hover:text-[#58a6ff]">🐙 GitHub</a>
                  <a href="https://linkedin.com/in/hosseindotnet" target="_blank" className="hover:text-[#58a6ff]">💼 LinkedIn</a>
                  <a href="https://instagram.com/hosseindotnet_" target="_blank" className="hover:text-[#58a6ff]">📷 Instagram</a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-xs text-[#484f58] border-t border-gray-800 font-mono">
        {t.footer}
      </footer>
    </main>
  );
}