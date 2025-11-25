import { motion } from 'framer-motion';
import { Leaf, Mail, Linkedin, Twitter, Github } from 'lucide-react';

const footerLinks = {
  Produit: ['Fonctionnalités', 'Tarifs', 'Sécurité', 'Roadmap'],
  Ressources: ['Documentation', 'Blog', 'Guides', 'Support'],
  Entreprise: ['À propos', 'Carrières', 'Presse', 'Contact'],
  Légal: ['Confidentialité', 'Conditions', 'Cookies', 'Licences'],
};

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Mail, href: '#', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-600 rounded-full mix-blend-multiply filter blur-3xl" />
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          <div className="lg:col-span-2">
            <motion.div
              className="flex items-center gap-2 mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">Roadmap.AI</span>
            </motion.div>
            <p className="text-gray-400 mb-6 max-w-sm">
              La plateforme éco-responsable qui accélère votre montée en
              compétences grâce à l'intelligence collective.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links], index) => (
            <div key={index}>
              <h3 className="font-semibold text-lg mb-4 text-orange-400">
                {category}
              </h3>
              <ul className="space-y-2">
                {links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <motion.a
                      href="#"
                      className="text-gray-400 hover:text-orange-400 transition-colors inline-block"
                      whileHover={{ x: 5 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2025 Roadmap.AI. Tous droits réservés. Fait avec 💚 pour la
              planète.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Leaf className="w-4 h-4 text-orange-500" />
              <span>Hébergement 100% énergie renouvelable</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
