import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0.5]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animation du conteneur principal avec effet de zoom
      gsap.from('.cta-container', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
        scale: 0.7,
        rotationY: -30,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out',
      });

      // Animation des éléments de fond avec parallax
      gsap.to('.cta-blob-1', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
        x: -100,
        y: -100,
        rotation: 360,
        scale: 1.5,
      });

      gsap.to('.cta-blob-2', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
        x: 100,
        y: 100,
        rotation: -360,
        scale: 1.3,
      });

      // Animation de pulsation sur le badge
      gsap.to('.cta-badge', {
        scale: 1.1,
        duration: 2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      // Animation des boutons avec effet de vague
      gsap.from('.cta-button', {
        scrollTrigger: {
          trigger: '.cta-buttons',
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'elastic.out(1, 0.5)',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-gradient-to-br from-white via-orange-50 to-white overflow-hidden"
    >
      <div className="absolute inset-0 opacity-30">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-orange-400 rounded-full"
            animate={{
              y: [0, -500, 0],
              x: [0, Math.random() * 100 - 50, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 8 + 4,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          style={{ scale, opacity }}
          className="cta-container max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-br from-orange-500 to-orange-700 rounded-3xl p-12 md:p-16 shadow-2xl relative overflow-hidden">
            <div className="cta-blob-1 absolute top-0 right-0 w-64 h-64 bg-orange-400 rounded-full mix-blend-overlay filter blur-3xl opacity-50" />
            <div className="cta-blob-2 absolute bottom-0 left-0 w-64 h-64 bg-orange-600 rounded-full mix-blend-overlay filter blur-3xl opacity-50" />

            <div className="relative z-10 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: false }}
                className="cta-badge inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span className="text-white font-medium text-sm">
                  Offre de lancement
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: false }}
                className="text-4xl md:text-5xl font-bold text-white mb-6"
              >
                Prêt à Révolutionner Votre Apprentissage ?
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: false }}
                className="mb-10 max-w-2xl mx-auto"
              >
                <div className="space-y-4 text-left">
                  {[
                    "Avec SofParcours, la formation devient plus facile, rapide, motivante et respectueuse de l'environnement.",
                    "Il suffit de tester, déployer et voir vos équipes progresser plus vite.",
                    "Rejoignez-nous pour améliorer l'apprentissage IT et booster la performance de chacun !"
                  ].map((text, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start gap-3 group"
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
                    >
                      <motion.div 
                        className="flex-shrink-0 w-2 h-2 bg-white rounded-full mt-2.5"
                        animate={{ 
                          scale: [1, 1.5, 1],
                          opacity: [0.7, 1, 0.7]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.3
                        }}
                      />
                      <motion.p 
                        className="text-lg md:text-xl text-orange-100 leading-relaxed"
                        whileHover={{ x: 5, color: '#ffffff' }}
                      >
                        {text}
                      </motion.p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: false }}
                className="cta-buttons flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <motion.button
                  className="cta-button group px-10 py-4 bg-white text-orange-600 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Commencer maintenant
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                </motion.button>

                <motion.button
                  className="cta-button px-10 py-4 border-2 border-white text-white rounded-full font-semibold text-lg hover:bg-white/10 transition-all backdrop-blur-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Parler à un expert
                </motion.button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: false }}
                className="mt-8 text-orange-100 text-sm"
              >
                ✨ Aucune carte de crédit requise • Accès immédiat • Support
                24/7
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
