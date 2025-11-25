import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Rocket, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animation principale d'entrée avec rebond
      const tl = gsap.timeline();
      
      tl.from('.hero-badge', {
        scale: 0,
        rotation: -180,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(2)',
      })
      .from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
      }, '-=0.4')
      .from('.hero-title', {
        backgroundPosition: '200% center',
        duration: 1.5,
        ease: 'power2.inOut',
      }, '-=0.8')
      .from('.hero-subtitle', {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
      }, '-=0.8')
      .from('.hero-cta', {
        y: 60,
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: 'back.out(1.5)',
      }, '-=0.6');

      // Animation de flottement continu pour le badge
      gsap.to('.hero-badge', {
        y: -10,
        duration: 2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      // Animation de parallax au scroll
      gsap.to('.hero-title', {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
        y: 150,
        opacity: 0.3,
        scale: 0.9,
      });

      gsap.to('.hero-subtitle', {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
        y: 100,
        opacity: 0,
      });

      gsap.to('.hero-cta', {
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
        y: 50,
        opacity: 0,
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-orange-100 overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-orange-400 rounded-full opacity-20"
            animate={{
              y: [0, -1000],
              x: [0, Math.random() * 200 - 100],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: '100%',
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 z-10 text-center">
        <motion.div
          className="hero-badge inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full mb-6"
          whileHover={{ scale: 1.05 }}
        >
          <Sparkles className="w-4 h-4 text-orange-600" />
          <span className="text-orange-800 font-medium text-sm">
            Plateforme éco-responsable
          </span>
        </motion.div>

        <h1 className="hero-title text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-700 bg-clip-text text-transparent">
          Accélérez Vos
          <br />
          Compétences
        </h1>

        <p className="hero-subtitle text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed">
          Des roadmaps personnalisées, un apprentissage collaboratif et une
          empreinte carbone réduite. Transformez votre parcours professionnel
          avec l'intelligence collective.
        </p>

        <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center items-center">
          <motion.button
            className="group relative px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10 flex items-center gap-2">
              Commencer gratuitement
              <Rocket className="w-5 h-5" />
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-orange-600 to-orange-700"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>

          <motion.button
            className="px-8 py-4 border-2 border-orange-500 text-orange-600 rounded-full font-semibold text-lg hover:bg-orange-50 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Découvrir la démo
          </motion.button>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-orange-500 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-orange-500 rounded-full mt-2" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
