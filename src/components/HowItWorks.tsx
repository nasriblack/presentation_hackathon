import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { UserPlus, Search, Trophy, UserCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    icon: UserPlus,
    title: 'Créez votre profil',
    description:
      'Renseignez vos compétences actuelles, votre poste et vos objectifs professionnels pour une expérience personnalisée.',
    position: 'left',
  },
  {
    icon: Search,
    title: 'Découvrez votre roadmap',
    description:
      'Notre système intelligent génère ou suggère des parcours adaptés à votre profil en privilégiant les ressources existantes.',
    position: 'right',
  },
  {
    icon: Trophy,
    title: 'Valorisez vos talents',
    description:
      'Débloquez des badges, devenez formateur interne et partagez votre expertise pour faire grandir toute l\'équipe.',
    position: 'left',
  },
  {
    icon: UserCheck,
    title: 'Facilitez le recrutement',
    description:
      'Les recruteurs identifient facilement les meilleurs candidats grâce aux parcours de formation complétés et aux badges obtenus.',
    position: 'right',
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animation de la ligne centrale avec effet de dessin
      gsap.from('.timeline-line', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1,
        },
        scaleY: 0,
        transformOrigin: 'top',
        ease: 'none',
      });

      // Animation des étapes avec effet de glissement et rotation
      steps.forEach((step, index) => {
        const direction = step.position === 'left' ? -150 : 150;
        
        gsap.from(`.step-${index}`, {
          scrollTrigger: {
            trigger: `.step-${index}`,
            start: 'top 85%',
            end: 'bottom 15%',
            toggleActions: 'play none none reverse',
          },
          x: direction,
          rotation: direction > 0 ? 15 : -15,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
        });

        // Animation des cartes avec effet de flip
        gsap.from(`.step-card-${index}`, {
          scrollTrigger: {
            trigger: `.step-${index}`,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
          rotationY: 90,
          opacity: 0,
          duration: 1,
          delay: 0.3,
          ease: 'back.out(1.5)',
        });
      });

      // Animation des numéros avec effet d'échelle et rotation
      gsap.from('.step-number', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
        scale: 0,
        rotation: 720,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'elastic.out(1, 0.4)',
      });

      // Animation de pulsation continue sur les numéros
      gsap.to('.step-number', {
        scale: 1.1,
        boxShadow: '0 0 30px rgba(251, 146, 60, 0.6)',
        duration: 2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: 0.5,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-gradient-to-br from-orange-50 via-white to-orange-100 overflow-hidden"
    >
      <motion.div
        className="absolute right-10 top-1/4 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        style={{ y }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-orange-800 bg-clip-text text-transparent">
            Comment Ça Marche ?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Quatre étapes simples pour transformer votre parcours professionnel
          </p>
        </motion.div>

        <div className="relative">
          <div className="timeline-line absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-orange-300 via-orange-500 to-orange-300" />

          {steps.map((step, index) => (
            <div
              key={index}
              className={`step-${index} relative flex items-center mb-24 last:mb-0 ${
                step.position === 'right' ? 'flex-row-reverse' : ''
              }`}
            >
              <motion.div
                className={`step-card-${index} w-full md:w-5/12 ${
                  step.position === 'right' ? 'text-left pl-8' : 'text-right pr-8'
                }`}
                whileHover={{ scale: 1.05 }}
              >
                <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-500">
                  <div
                    className={`flex items-center gap-4 mb-4 ${
                      step.position === 'right' ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                      <step.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="step-number absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-xl z-10"
                whileInView={{ scale: [0, 1.2, 1] }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: false }}
              >
                {index + 1}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
