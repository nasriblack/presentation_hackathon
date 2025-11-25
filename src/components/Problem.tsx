import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertCircle, Target, Zap, TrendingUp, Users, Brain } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const problems = [
  {
    icon: AlertCircle,
    title: 'Formation Inefficace',
    description:
      'Les méthodes traditionnelles de formation ne suivent pas le rythme des évolutions technologiques et des besoins individuels.',
    color: 'from-red-400 to-red-600',
  },
  {
    icon: Users,
    title: 'Manque de Collaboration',
    description:
      'Les connaissances restent isolées, empêchant le partage d\'expertise et l\'apprentissage collectif au sein des équipes.',
    color: 'from-orange-400 to-orange-600',
  },
  {
    icon: TrendingUp,
    title: 'Obsolescence Rapide',
    description:
      'Les compétences deviennent rapidement obsolètes dans un monde en constante évolution technologique.',
    color: 'from-yellow-400 to-yellow-600',
  },
];

const triggers = [
  {
    icon: Brain,
    title: 'Intelligence Artificielle',
    description:
      'L\'IA peut personnaliser les parcours d\'apprentissage, mais sa consommation énergétique pose question.',
  },
  {
    icon: Target,
    title: 'Besoin de Personnalisation',
    description:
      'Chaque professionnel a des besoins uniques qui nécessitent des solutions sur-mesure.',
  },
  {
    icon: Zap,
    title: 'Urgence Écologique',
    description:
      'Nécessité de solutions technologiques qui réduisent l\'empreinte carbone tout en restant performantes.',
  },
];

export default function Problem() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline principale pour l'entrée du header
      const headerTl = gsap.timeline();
      
      headerTl
        .from('.problem-badge', {
          scale: 0,
          rotation: -360,
          opacity: 0,
          duration: 1,
          ease: 'back.out(2)',
        })
        .from('.problem-main-title', {
          y: 150,
          opacity: 0,
          scale: 0.8,
          duration: 1.2,
          ease: 'power4.out',
        }, '-=0.5')
        .from('.problem-main-title', {
          backgroundPosition: '200% center',
          duration: 2,
          ease: 'power2.inOut',
        }, '-=1')
        .from('.problem-subtitle', {
          y: 80,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        }, '-=0.7');

      // Animation de flottement sur le badge
      gsap.to('.problem-badge', {
        y: -10,
        rotation: 5,
        duration: 2.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      // Animation du point d'interrogation avec multiples effets
      const questionTl = gsap.timeline({ repeat: -1 });
      
      questionTl
        .to('.question-mark-icon', {
          rotationY: 360,
          duration: 6,
          ease: 'power1.inOut',
        })
        .to('.question-mark-icon', {
          scale: 1.15,
          duration: 0.4,
          ease: 'back.out(2)',
        }, '-=3')
        .to('.question-mark-icon', {
          scale: 1,
          duration: 0.4,
          ease: 'back.in(2)',
        });

      // Animation subtile de flottement
      gsap.to('.question-mark-icon', {
        y: -15,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Animation du bonhomme - pensif
      gsap.to('.stick-figure-head', {
        rotation: -5,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Animation du bras qui pointe
      gsap.to('.pointing-arm', {
        rotation: -35,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Animation des jambes
      gsap.to('.left-leg', {
        rotation: 5,
        transformOrigin: 'top center',
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.right-leg', {
        rotation: -5,
        transformOrigin: 'top center',
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Animation des cartes de problèmes avec effet 3D avancé
      gsap.from('.problem-card', {
        scrollTrigger: {
          trigger: '.problems-grid',
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
        y: 150,
        rotationX: -30,
        rotationY: -15,
        opacity: 0,
        scale: 0.7,
        duration: 1.3,
        stagger: {
          amount: 0.6,
          from: 'start',
        },
        ease: 'back.out(1.7)',
      });

      // Animation des icônes de problèmes avec rotation multiple
      gsap.from('.problem-icon', {
        scrollTrigger: {
          trigger: '.problems-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        scale: 0,
        rotation: -540,
        duration: 1.5,
        stagger: 0.2,
        ease: 'elastic.out(1, 0.4)',
      });

      // Animation de pulsation continue sur les icônes de problèmes
      gsap.to('.problem-icon', {
        scale: 1.15,
        boxShadow: '0 10px 40px rgba(239, 68, 68, 0.4)',
        duration: 2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: {
          amount: 1,
          from: 'random',
        },
      });

      // Animation de la section approche avec effet de révélation
      gsap.from('.approach-title', {
        scrollTrigger: {
          trigger: '.approach-section',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        y: 100,
        opacity: 0,
        scale: 0.9,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.2,
      });

      // Animation de la grande carte orange avec effet 3D
      gsap.from('.approach-card', {
        scrollTrigger: {
          trigger: '.approach-card',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        scale: 0.8,
        rotationY: 20,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out',
      });

      // Animation des statistiques avec compteur
      gsap.from('.stat-box', {
        scrollTrigger: {
          trigger: '.stats-grid',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        scale: 0,
        rotation: 180,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: 'back.out(2)',
      });

      // Animation de flottement sur les stats
      gsap.to('.stat-box', {
        y: -15,
        duration: 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: 0.4,
      });

      // Animation des déclencheurs avec effet de vague
      gsap.from('.trigger-card', {
        scrollTrigger: {
          trigger: '.triggers-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        x: (index) => {
          const positions = [-200, 0, 200];
          return positions[index % 3];
        },
        y: 100,
        rotation: (index) => (index % 2 === 0 ? -15 : 15),
        opacity: 0,
        scale: 0.8,
        duration: 1.4,
        stagger: 0.2,
        ease: 'power3.out',
      });

      // Animation continue des icônes de déclencheurs avec rotation
      gsap.to('.trigger-icon', {
        y: -15,
        rotation: 360,
        duration: 20,
        ease: 'none',
        repeat: -1,
        stagger: {
          amount: 10,
          from: 'random',
        },
      });

      // Animation de pulsation sur les icônes de déclencheurs
      gsap.to('.trigger-icon', {
        scale: 1.2,
        boxShadow: '0 15px 50px rgba(251, 146, 60, 0.5)',
        duration: 2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: 0.5,
      });

      // Animation des backgrounds blobs
      gsap.to('.bg-blob-1', {
        x: 100,
        y: -100,
        scale: 1.3,
        duration: 10,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      gsap.to('.bg-blob-2', {
        x: -100,
        y: 100,
        scale: 1.2,
        duration: 12,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      // Animation de parallax sur le scroll
      gsap.to('.problem-main-title', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
        y: 200,
        opacity: 0.2,
        scale: 0.8,
      });

      gsap.to('.problem-subtitle', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
        y: 150,
        opacity: 0,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen py-32 bg-gradient-to-br from-gray-50 via-orange-50 to-white overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="bg-blob-1 absolute top-20 left-10 w-96 h-96 bg-red-300 rounded-full mix-blend-multiply filter blur-3xl" />
        <div className="bg-blob-2 absolute bottom-20 right-10 w-96 h-96 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            className="problem-badge inline-flex items-center gap-2 px-6 py-3 bg-red-100 rounded-full mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <AlertCircle className="w-5 h-5 text-red-600" />
            <span className="text-red-800 font-semibold">Problématique</span>
          </motion.div>

          <h1 className="problem-main-title text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-red-600 via-orange-500 to-orange-700 bg-clip-text text-transparent">
            Les Défis de la Formation
            <br />
            Moderne
          </h1>

          <p className="problem-subtitle text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-16">
            Dans un monde en constante évolution, les organisations font face à des défis
            majeurs pour maintenir leurs équipes à jour tout en respectant l'environnement.
          </p>

          {/* Contexte Orange - Liste à puces animée */}
          <motion.div 
            className="max-w-4xl mx-auto mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-orange-200">
              <p className="text-lg md:text-xl text-gray-800 mb-8 leading-relaxed font-medium">
                Notre projet est né d'un constat simple chez <span className="text-orange-600 font-bold">Orange Wholesale IT</span> : chaque jour, nous nous posons les mêmes questions :
              </p>

              <div className="space-y-6 mb-8">
                {[
                  "Comment faire progresser rapidement nos collaborateurs ?",
                  "Comment identifier ceux qui ont déjà acquis des compétences pour les valoriser dans la mobilité interne ?",
                  "Et surtout, comment tout cela peut se faire efficacement, sans perdre de temps, d'énergie ni d'argent ?"
                ].map((question, index) => (
                  <motion.div
                    key={index}
                    className="question-item flex items-start gap-4 group"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                  >
                    <motion.div 
                      className="flex-shrink-0 w-3 h-3 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full mt-2"
                      animate={{ 
                        scale: [1, 1.3, 1],
                        boxShadow: ['0 0 0 0 rgba(251, 146, 60, 0.4)', '0 0 0 10px rgba(251, 146, 60, 0)', '0 0 0 0 rgba(251, 146, 60, 0.4)']
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.3
                      }}
                    />
                    <motion.p 
                      className="text-lg text-gray-700 leading-relaxed group-hover:text-orange-600 transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      {question}
                    </motion.p>
                  </motion.div>
                ))}
              </div>

              <motion.div 
                className="border-t-2 border-orange-200 pt-8"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <p className="text-base md:text-lg text-gray-700 mb-4 font-medium">
                  Si nous n'y répondons pas, cela entraîne :
                </p>
                <div className="flex flex-wrap gap-3">
                  {[
                    "📉 Baisse de productivité",
                    "💔 Perte de talents",
                    "🐌 Montée en compétences lente",
                    "💸 Gaspillage de ressources"
                  ].map((consequence, index) => (
                    <motion.span
                      key={index}
                      className="consequence-tag inline-flex items-center px-4 py-2 bg-gradient-to-r from-red-100 to-orange-100 text-red-700 rounded-full font-semibold text-sm shadow-md"
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: false }}
                      transition={{ 
                        duration: 0.4,
                        delay: 1 + (index * 0.1),
                        type: 'spring',
                        bounce: 0.5
                      }}
                      whileHover={{ 
                        scale: 1.1,
                        boxShadow: '0 10px 25px rgba(239, 68, 68, 0.3)'
                      }}
                    >
                      {consequence}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Problems Grid */}
        <div className="problems-grid grid md:grid-cols-3 gap-8 mb-32">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              className="problem-card group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500"
              whileHover={{ y: -10 }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${problem.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}
              />

              <div
                className={`problem-icon w-16 h-16 bg-gradient-to-br ${problem.color} rounded-xl flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}
              >
                <problem.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {problem.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{problem.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Triggers Section */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <motion.div
              className="inline-flex items-center gap-2 px-6 py-3 bg-orange-100 rounded-full mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <Zap className="w-5 h-5 text-orange-600" />
              <span className="text-orange-800 font-semibold">Les Déclencheurs</span>
            </motion.div>

            <h2 className="approach-title text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Pourquoi Maintenant ?
            </h2>
            <p className="approach-title text-xl text-gray-600 max-w-3xl mx-auto">
              Les conditions sont réunies pour révolutionner la formation professionnelle.
            </p>
          </div>

          <div className="triggers-grid grid md:grid-cols-3 gap-8 mb-12">
            {triggers.map((trigger, index) => (
              <motion.div
                key={index}
                className="trigger-card bg-gradient-to-br from-white to-orange-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-orange-200"
                whileHover={{ y: -10 }}
              >
                <div className="trigger-icon w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center mb-6 mx-auto">
                  <trigger.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                  {trigger.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-center">
                  {trigger.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Détails des déclencheurs */}
          <motion.div 
            className="max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl p-8 md:p-12 shadow-xl border-2 border-orange-300">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
                Les Constats au Quotidien
              </h3>

              <div className="space-y-6 mb-8">
                {[
                  "Les formations traditionnelles sont longues et peu motivantes",
                  "Chercher l'information prend trop de temps",
                  "Réaffecter rapidement les équipes est difficile : chaque projet a des technologies différentes, les collaborateurs ne maîtrisent pas tout et doivent chercher leurs propres formations"
                ].map((constat, index) => (
                  <motion.div
                    key={index}
                    className="constat-item flex items-start gap-4 group"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                  >
                    <motion.div 
                      className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-red-500 to-orange-600 rounded-lg flex items-center justify-center mt-1"
                      animate={{ 
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{ 
                        duration: 3,
                        repeat: Infinity,
                        delay: index * 0.4
                      }}
                    >
                      <AlertCircle className="w-5 h-5 text-white" />
                    </motion.div>
                    <motion.p 
                      className="text-lg md:text-xl text-gray-800 leading-relaxed group-hover:text-orange-700 transition-colors font-medium"
                      whileHover={{ x: 5 }}
                    >
                      {constat}
                    </motion.p>
                  </motion.div>
                ))}
              </div>

              <motion.div 
                className="border-t-2 border-orange-300 pt-8"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-6 md:p-8 text-white shadow-lg">
                  <h4 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-3">
                    <motion.div
                      animate={{ 
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity
                      }}
                    >
                      ⚠️
                    </motion.div>
                    Résultat :
                  </h4>
                  <p className="text-lg md:text-xl leading-relaxed mb-6">
                    Productivité en baisse, compétences pas toujours à jour et perte de temps, d'énergie et d'argent.
                  </p>
                  <motion.div 
                    className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border-2 border-white/40"
                    whileHover={{ scale: 1.02 }}
                  >
                    <p className="text-xl md:text-2xl font-bold text-center italic">
                      Il nous fallait une solution simple, rapide et efficace.
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Approach Section */}
        <div className="approach-section">
          <div className="text-center mb-16">
            <h2 className="approach-title text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Notre Approche
            </h2>
            <p className="approach-title text-xl text-gray-600 max-w-3xl mx-auto">
              Une solution innovante qui combine personnalisation, collaboration et
              responsabilité environnementale pour transformer l'apprentissage en entreprise.
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-700 rounded-3xl p-12 md:p-16 text-white shadow-2xl approach-card">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-6">
                  Intelligence Collective + IA Responsable
                </h3>
                <p className="text-orange-100 text-lg leading-relaxed mb-6">
                  Nous privilégions la réutilisation des parcours validés par la communauté,
                  limitant ainsi l'usage intensif de l'IA et réduisant considérablement
                  l'empreinte carbone de la plateforme.
                </p>
                <p className="text-orange-100 text-lg leading-relaxed">
                  L'IA n'intervient qu'en dernier recours pour générer des roadmaps uniques,
                  garantissant personnalisation et efficacité énergétique.
                </p>
              </div>
              <div className="stats-grid grid grid-cols-2 gap-6">
                <motion.div
                  className="stat-box bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-4xl font-bold mb-2">-60%</div>
                  <div className="text-orange-100 text-sm">Émissions CO₂</div>
                </motion.div>
                <motion.div
                  className="stat-box bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-4xl font-bold mb-2">3x</div>
                  <div className="text-orange-100 text-sm">Plus Rapide</div>
                </motion.div>
                <motion.div
                  className="stat-box bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-4xl font-bold mb-2">85%</div>
                  <div className="text-orange-100 text-sm">Engagement</div>
                </motion.div>
                <motion.div
                  className="stat-box bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-4xl font-bold mb-2">100%</div>
                  <div className="text-orange-100 text-sm">Personnalisé</div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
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
