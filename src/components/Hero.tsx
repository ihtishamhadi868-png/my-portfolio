import { motion } from 'framer-motion';
import { Github, Download } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import profileImg from '../assets/images/profile.png';
import cvFile from '../assets/Ihtisham-Ul-Hadi-CV.pdf';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1.2,
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1,
        type: "spring" as const,
        bounce: 0.3,
        damping: 15
      }
    }
  };

  const nameVariants = {
    hidden: { opacity: 0, y: 80, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.2,
        type: "spring" as const,
        bounce: 0.2,
        damping: 12
      }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        type: "spring" as const,
        bounce: 0.4,
        damping: 10
      }
    }
  };

  const floatingVariants = {
    animate: {
      y: [0, -4, 0],
      rotate: [0, 1.2, -1.2, 0],
      scale: [1, 1.01, 1],
      transition: {
        duration: 10,
        repeat: Infinity,
        ease: "easeInOut" as const
      }
    }
  };

  const socialLinks = [
    { icon: Github, href: 'https://github.com/ihtishamhadi868-png', label: 'GitHub' },
    { icon: SiWhatsapp, href: 'https://wa.me/923409513307', label: 'WhatsApp' },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-left"
          >
            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 mb-4 font-medium"
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              variants={nameVariants}
              className="text-5xl md:text-7xl font-bold text-gray-700 mb-6 leading-tight"
            >
              Ihtisham ul Hadi
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className="text-2xl md:text-3xl text-gray-600 mb-6 font-medium"
            >
              Web Developer
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl"
            >
              React, TypeScript & modern front-end tooling
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-base text-gray-600 mb-12 leading-relaxed max-w-2xl"
            >
              I design and build clear, responsive web experiences with React and TypeScript. I care about solid UI, maintainable code, and shipping features that work well for real users—whether that is a portfolio, a dashboard, or a product landing page.
            </motion.p>

            <motion.div
              variants={buttonVariants}
              className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 mb-12"
            >
              <motion.button
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  transition: { duration: 0.3, type: "spring" as const, stiffness: 300 }
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = cvFile;
                  link.download = 'Ihtisham-Ul-Hadi-CV.pdf';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="px-8 py-4 text-gray-700 font-semibold rounded-2xl transition-all duration-300 border border-gray-300 relative overflow-hidden group"
                style={{
                  backgroundColor: 'var(--neu-bg)'
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = 'inset 6px 6px 12px var(--neu-shadow-dark), inset -6px -6px 12px var(--neu-shadow-light)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none';
                }}
              >
                <motion.span
                  className="relative z-10 flex items-center gap-2"
                  whileHover={{ x: 2 }}
                  transition={{ duration: 0.2 }}
                >
                  <Download size={20} />
                  Download CV
                </motion.span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-300 opacity-0 group-hover:opacity-20"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 text-white font-semibold rounded-2xl transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  boxShadow: '0 10px 20px rgba(102, 126, 234, 0.3)'
                }}
              >
                Contact Info
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 text-white font-semibold rounded-2xl transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  boxShadow: '0 10px 20px rgba(102, 126, 234, 0.3)'
                }}
              >
                View Projects
              </motion.button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex space-x-4"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{
                    scale: 1.15,
                    y: -5,
                    rotate: 5,
                    transition: { duration: 0.3, type: "spring" as const, stiffness: 400 }
                  }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-gray-600 transition-all duration-300 relative overflow-hidden group"
                  style={{
                    backgroundColor: 'var(--neu-bg)',
                    boxShadow: '6px 6px 12px var(--neu-shadow-dark), -6px -6px 12px var(--neu-shadow-light)'
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '3px 3px 6px var(--neu-shadow-dark), -3px -3px 6px var(--neu-shadow-light)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '6px 6px 12px var(--neu-shadow-dark), -6px -6px 12px var(--neu-shadow-light)';
                  }}
                  aria-label={social.label}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 opacity-0 group-hover:opacity-30"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div
                    whileHover={{
                      scale: 1.2,
                      rotate: [0, 10, -10, 0],
                      transition: { duration: 0.6, ease: "easeInOut" as const }
                    }}
                  >
                    <social.icon size={20} />
                  </motion.div>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Animated Code Editor Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="flex flex-col items-center lg:items-center relative"
          >
            <motion.div
              variants={floatingVariants}
              animate="animate"
              whileHover={{ scale: 1.02, y: -2 }}
              className="w-[16rem] h-[16rem] md:w-[20rem] md:h-[20rem] rounded-full overflow-hidden p-3 -translate-y-12 md:-translate-y-24"
              style={{ boxShadow: '20px 20px 40px var(--neu-shadow-dark), -20px -20px 40px var(--neu-shadow-light)', backgroundColor: 'var(--neu-bg)' }}
            >
              <img
                src={profileImg}
                alt="Ihtisham ul Hadi"
                className="w-full h-full rounded-full object-cover object-[center_30%]"
                style={{ boxShadow: 'inset 6px 6px 12px var(--neu-shadow-dark), inset -6px -6px 12px var(--neu-shadow-light)' }}
              />
            </motion.div>

          </motion.div>
        </div>


      </div>
    </section>
  );
};

export default Hero;