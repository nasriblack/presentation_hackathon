import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, Users, Award, Leaf } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  {
    icon: TrendingUp,
    value: '90%',
    label: 'Plus rapide',
    description: 'Montée en compétences accélérée',
  },
  {
    icon: Users,
    value: '100%',
    label: 'Collaboration',
    description: 'Taux d\'engagement communautaire',
  },
  {
    icon: Award,
    value: 'Illimité',
    label: 'Badges',
    description: 'Certifications débloquées',
  },
  {
    icon: Leaf,
    value: '-70%',
    label: 'CO₂',
    description: 'Réduction de l\'empreinte carbone',
  },
];

export default function Impact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: '-100px' });
  const counterRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animation des cartes avec effet 3D et échelle
      gsap.from('.stat-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
        scale: 0.5,
        rotationY: 180,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'back.out(1.7)',
      });

      // Animation des icônes avec rotation continue
      gsap.to('.stat-icon', {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: 'none',
        stagger: {
          amount: 5,
          from: 'random',
        },
      });

      // Animation de flottement pour les cartes
      gsap.to('.stat-card', {
        y: -15,
        duration: 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: {
          amount: 1.5,
          from: 'random',
        },
      });

      // Compteurs animés avec GSAP
      counterRefs.current.forEach((counter, index) => {
        if (counter) {
          const currentStat = stats[index];
          const currentValue = currentStat.value;
          
          // Si c'est "Illimité", juste animer l'apparition sans compter
          if (currentValue === 'Illimité') {
            counter.textContent = 'Illimité';
            gsap.from(counter, {
              scrollTrigger: {
                trigger: counter,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              },
              scale: 0,
              opacity: 0,
              duration: 1,
              ease: 'back.out(2)',
            });
            return;
          }
          
          // Pour les valeurs numériques
          const hasNegative = currentValue.includes('-');
          const hasPercent = currentValue.includes('%');
          const targetValue = parseInt(currentValue.replace(/[^0-9-]/g, ''));
          
          gsap.fromTo(counter, {
            textContent: 0,
          }, {
            scrollTrigger: {
              trigger: counter,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
            textContent: targetValue,
            duration: 2.5,
            ease: 'power2.out',
            snap: { textContent: 1 },
            onUpdate: function() {
              const value = Math.round(this.targets()[0].textContent);
              let displayValue: string = hasNegative ? `-${Math.abs(value)}` : String(value);
              if (hasPercent) displayValue += '%';
              counter.textContent = displayValue;
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-gradient-to-br from-orange-600 via-orange-500 to-orange-700 overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIGZpbGw9IiNmZmYiIG9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            L'Impact Mesurable
          </h2>
          <p className="text-xl text-orange-100 max-w-2xl mx-auto">
            Des résultats concrets pour votre organisation et la planète
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="stat-card relative group"
              whileHover={{ y: -10 }}
            >
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-500">
                <motion.div
                  className="stat-icon w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-500"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <stat.icon className="w-8 h-8 text-white" />
                </motion.div>

                <div className="text-center">
                  <motion.div
                    ref={(el) => {
                      if (el) counterRefs.current[index] = el;
                    }}
                    className="text-5xl font-bold text-white mb-2"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-xl font-semibold text-orange-100 mb-2">
                    {stat.label}
                  </div>
                  <div className="text-sm text-orange-200">
                    {stat.description}
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-orange-100 text-lg mb-8">
            Rejoignez des centaines d'organisations qui transforment leur
            apprentissage
          </p>
          <motion.button
            className="px-10 py-4 bg-white text-orange-600 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Demander une démo
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
