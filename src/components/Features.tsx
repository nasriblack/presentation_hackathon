import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Map,
  Users,
  BookOpen,
  Award,
  Leaf,
  Target,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Map,
    title: 'Roadmaps Personnalisées',
    description:
      'Générez des parcours sur-mesure adaptés à votre profil, vos compétences actuelles et vos objectifs professionnels.',
    color: 'from-orange-400 to-orange-600',
  },
  {
    icon: Target,
    title: 'IA Éco-Responsable',
    description:
      'Privilégie les parcours validés de la base de connaissances pour limiter la consommation énergétique de l\'IA.',
    color: 'from-orange-500 to-orange-700',
  },
  {
    icon: BookOpen,
    title: 'Roadmaps Validées',
    description:
      'Accédez à une bibliothèque de parcours éprouvés et validés par la communauté pour un apprentissage optimal.',
    color: 'from-orange-600 to-orange-800',
  },
  {
    icon: Users,
    title: 'Apprentissage Collaboratif',
    description:
      'Rejoignez des rooms de formation et apprenez ensemble. Partagez vos connaissances et progressez collectivement.',
    color: 'from-orange-400 to-orange-600',
  },
  {
    icon: Award,
    title: 'Système de Motivation',
    description:
      'Débloquez des badges, suivez vos progrès et devenez formateur interne pour valoriser votre expertise.',
    color: 'from-orange-500 to-orange-700',
  },
  {
    icon: Leaf,
    title: 'Impact Environnemental',
    description:
      'Réduisez votre empreinte carbone grâce à une approche intelligente qui optimise l\'utilisation des ressources.',
    color: 'from-orange-600 to-orange-800',
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: '-100px' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animation des cartes avec effet 3D
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
        y: 100,
        rotationX: -15,
        opacity: 0,
        duration: 1,
        stagger: {
          amount: 0.6,
          from: 'start',
        },
        ease: 'back.out(1.5)',
      });

      // Animation des icônes avec rotation
      gsap.from('.feature-icon', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
        scale: 0,
        rotation: -360,
        duration: 1.2,
        stagger: 0.2,
        ease: 'elastic.out(1, 0.5)',
      });

      // Animation de pulsation continue sur les icônes
      gsap.to('.feature-icon', {
        scale: 1.05,
        duration: 2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: {
          amount: 1,
          from: 'random',
        },
      });

      // Animation des blobs de fond
      gsap.to('.blob-1', {
        x: 50,
        y: -50,
        scale: 1.2,
        duration: 8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      gsap.to('.blob-2', {
        x: -50,
        y: 50,
        scale: 0.9,
        duration: 10,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      gsap.to('.blob-3', {
        x: 30,
        y: -30,
        scale: 1.1,
        duration: 7,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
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
        <div className="blob-1 absolute top-20 left-10 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl" />
        <div
          className="blob-2 absolute top-40 right-10 w-72 h-72 bg-orange-400 rounded-full mix-blend-multiply filter blur-xl"
        />
        <div
          className="blob-3 absolute bottom-20 left-1/2 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-orange-800 bg-clip-text text-transparent">
            Fonctionnalités Clés
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Une plateforme complète pour accélérer votre montée en compétences
            tout en respectant l'environnement
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="feature-card group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500"
              whileHover={{ y: -10 }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}
              />

              <div
                className={`feature-icon w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}
              >
                <feature.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              <motion.div
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
