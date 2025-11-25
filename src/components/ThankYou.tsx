import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ThankYou() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animation de la carte avec effet 3D
      gsap.from('.thank-you-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
        scale: 0.5,
        rotationY: 180,
        opacity: 0,
        duration: 1.5,
        ease: 'back.out(1.5)',
      });

      // Animation des particules flottantes
      gsap.to('.floating-particle', {
        y: -30,
        x: 'random(-20, 20)',
        duration: 'random(2, 4)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: {
          amount: 2,
          from: 'random',
        },
      });

      // Animation de pulsation du cœur
      gsap.to('.heart-icon', {
        scale: 1.3,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 bg-gradient-to-br from-orange-50 via-white to-orange-50 overflow-hidden"
    >
      {/* Particules de fond */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="floating-particle absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          >
            <Sparkles 
              className="text-orange-300 opacity-30" 
              size={Math.random() * 20 + 10}
            />
          </div>
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="thank-you-card max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 1 }}
        >
          <div className="bg-white rounded-3xl p-12 md:p-20 shadow-2xl border-4 border-orange-200 relative overflow-hidden">
            {/* Blobs décoratifs */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-orange-200 to-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br from-orange-300 to-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse" style={{ animationDelay: '1s' }} />

            <div className="relative z-10 text-center">
              {/* Icône cœur animée */}
              <motion.div
                className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full mb-8 shadow-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Heart className="heart-icon w-10 h-10 text-white fill-white" />
              </motion.div>

              {/* Message principal */}
              <motion.h2
                className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-600 bg-clip-text text-transparent"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Merci pour votre attention
              </motion.h2>

              {/* Emoji et texte secondaire */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mb-8"
              >
                <motion.span
                  className="text-6xl md:text-8xl inline-block"
                  animate={{ 
                    rotate: [0, 14, -8, 14, -4, 10, 0],
                  }}
                  transition={{ 
                    duration: 2.5,
                    repeat: Infinity,
                    repeatDelay: 1
                  }}
                >
                  🙏
                </motion.span>
              </motion.div>

              <motion.p
                className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto leading-relaxed mb-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                Nous espérons que notre solution vous inspirera et transformera 
                l'apprentissage au sein de votre organisation.
              </motion.p>

              {/* Ligne décorative */}
              <motion.div
                className="flex items-center justify-center gap-4 mb-6"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <div className="h-1 w-16 bg-gradient-to-r from-transparent to-orange-400 rounded-full" />
                <Sparkles className="text-orange-500" />
                <div className="h-1 w-16 bg-gradient-to-l from-transparent to-orange-400 rounded-full" />
              </motion.div>

              {/* Message final */}
              <motion.p
                className="text-lg text-orange-600 font-semibold italic"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 1 }}
              >
                À très bientôt sur Roadmap.AI
              </motion.p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
