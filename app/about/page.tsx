'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const AboutPage = () => {
  const skills = [
    { name: 'Intelligence Artificielle', level: 95, icon: 'ri-brain-line' },
    { name: 'Machine Learning', level: 92, icon: 'ri-robot-line' },
    { name: 'Data Science', level: 88, icon: 'ri-bar-chart-line' },
    { name: 'Développement Web', level: 90, icon: 'ri-code-line' },
    { name: 'Cloud Computing', level: 85, icon: 'ri-cloud-line' },
    { name: 'Cybersécurité', level: 80, icon: 'ri-shield-check-line' }
  ];

  const achievements = [
    {
      icon: 'ri-trophy-line',
      title: '500+ Projets IA',
      description: 'Projets d\'intelligence artificielle réalisés avec succès'
    },
    {
      icon: 'ri-team-line',
      title: '200+ Clients',
      description: 'Entreprises accompagnées dans leur transformation digitale'
    },
    {
      icon: 'ri-graduation-cap-line',
      title: '1000+ Étudiants',
      description: 'Professionnels formés aux technologies IA'
    },
    {
      icon: 'ri-award-line',
      title: '15+ Certifications',
      description: 'Certifications internationales en IA et cybersécurité'
    }
  ];

  const timeline = [
    {
      year: '2018',
      title: 'Début dans l\'IA',
      description: 'Premières expériences avec les algorithmes de machine learning'
    },
    {
      year: '2020',
      title: 'Spécialisation Deep Learning',
      description: 'Maîtrise des réseaux de neurones et vision par ordinateur'
    },
    {
      year: '2022',
      title: 'Création Synchronia-labs',
      description: 'Lancement de l\'entreprise spécialisée en solutions IA'
    },
    {
      year: '2024',
      title: 'Leader IA en Algérie',
      description: 'Référence nationale en consulting et formation IA'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0f0a] relative overflow-hidden">
      {/* AI Background Images */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Image
          src="https://readdy.ai/api/search-image?query=Futuristic%20neural%20network%20visualization%20with%20glowing%20green%20nodes%20and%20connections%2C%20dark%20background%2C%20cyberpunk%20aesthetic%2C%20digital%20brain%20patterns%2C%20abstract%20AI%20technology%20concept%2C%20minimalist%20design&width=400&height=600&seq=about1&orientation=portrait"
          alt="AI Neural Network"
          width={400}
          height={600}
          className="absolute top-10 right-10 opacity-10 blur-sm object-cover"
        />
        <Image
          src="https://readdy.ai/api/search-image?query=Abstract%20artificial%20intelligence%20data%20flow%20visualization%2C%20green%20glowing%20particles%2C%20digital%20matrix%20patterns%2C%20futuristic%20technology%20backdrop%2C%20dark%20theme%2C%20elegant%20design&width=500&height=300&seq=about2&orientation=landscape"
          alt="AI Data Flow"
          width={500}
          height={300}
          className="absolute bottom-20 left-10 opacity-15 blur-sm object-cover"
        />
        <Image
          src="https://readdy.ai/api/search-image?query=Cyberpunk%20AI%20chip%20processor%20with%20green%20neon%20circuits%2C%20technological%20patterns%2C%20dark%20background%2C%20futuristic%20computing%20concept%2C%20detailed%20microelectronics%20design&width=300&height=300&seq=about3&orientation=squarish"
          alt="AI Processor"
          width={300}
          height={300}
          className="absolute top-1/2 left-1/3 opacity-8 blur-sm object-cover"
        />
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4 relative">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://readdy.ai/api/search-image?query=Professional%20AI%20developer%20workspace%20with%20multiple%20monitors%20displaying%20code%20and%20neural%20networks%2C%20dark%20cyberpunk%20environment%20with%20green%20neon%20lighting%2C%20futuristic%20tech%20lab%20setup%2C%20clean%20modern%20design%2C%20coding%20atmosphere&width=1920&height=1080&seq=abouthero&orientation=landscape')`
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f0a]/95 via-[#0a0f0a]/80 to-transparent"></div>
          </div>

          <div className="container mx-auto relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full"
              >
                <h1 className="text-5xl lg:text-7xl font-bold mb-6">
                  <span className="text-[#00ff87] drop-shadow-[0_0_20px_#00ff87]">Agent47</span>
                  <br />
                  <span className="text-white">Coder</span>
                </h1>
                <div className="text-xl lg:text-2xl text-gray-300 mb-8 space-y-2">
                  <p className="flex items-center">
                    <i className="ri-github-fill text-[#00ff87] mr-3"></i>
                    GitHub: agent47-coder
                  </p>
                  <p className="flex items-center">
                    <i className="ri-map-pin-line text-[#00ff87] mr-3"></i>
                    Alger, Algérie
                  </p>
                  <p className="flex items-center">
                    <i className="ri-rocket-line text-[#00ff87] mr-3"></i>
                    Fondateur de Synchronia-labs.ai
                  </p>
                </div>
                <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                  Développeur IA passionné et entrepreneur tech, spécialisé dans les solutions d'intelligence artificielle avancées. 
                  Je transforme les défis complexes en opportunités d'innovation à travers le code et l'IA.
                </p>
                <div className="flex flex-wrap gap-4">
                  <motion.a
                    href="https://github.com/agent47-coder"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#00ff87]/20 to-[#00ff87]/40 border border-[#00ff87]/50 text-[#00ff87] font-semibold hover:from-[#00ff87]/30 hover:to-[#00ff87]/50 hover:shadow-[0_0_30px_#00ff87/30] transition-all duration-300 whitespace-nowrap"
                  >
                    <i className="ri-github-fill mr-2"></i>
                    Voir mon GitHub
                  </motion.a>
                  <motion.a
                    href="https://t.me/synchronia_labs"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-2xl border border-[#00ff87]/50 text-white hover:bg-[#00ff87]/10 transition-all duration-300 whitespace-nowrap"
                  >
                    <i className="ri-telegram-fill mr-2"></i>
                    Contact Telegram
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Expertise <span className="text-[#00ff87]">Technique</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                Des compétences approfondies dans les technologies de pointe pour créer l'avenir de l'IA
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-black/30 rounded-2xl p-6 border border-[#00ff87]/20 backdrop-blur-sm hover:border-[#00ff87]/40 transition-all duration-300"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-[#00ff87]/20 rounded-xl mr-4">
                      <i className={`${skill.icon} text-[#00ff87] text-xl`}></i>
                    </div>
                    <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
                  </div>
                  <div className="relative">
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-2 bg-gradient-to-r from-[#00ff87] to-[#00ff87]/60 rounded-full"
                      />
                    </div>
                    <span className="text-[#00ff87] text-sm font-semibold mt-2 block">{skill.level}%</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="py-20 px-4 bg-black/20">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Réalisations <span className="text-[#00ff87]">Clés</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                Des chiffres qui témoignent de l'impact et de l'expertise de Synchronia-labs
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center bg-black/30 rounded-2xl p-8 border border-[#00ff87]/20 backdrop-blur-sm hover:border-[#00ff87]/40 hover:transform hover:scale-105 transition-all duration-300"
                >
                  <div className="w-16 h-16 flex items-center justify-center bg-[#00ff87]/20 rounded-2xl mx-auto mb-6">
                    <i className={`${achievement.icon} text-[#00ff87] text-2xl`}></i>
                  </div>
                  <h3 className="text-2xl font-bold text-[#00ff87] mb-3">{achievement.title}</h3>
                  <p className="text-gray-400">{achievement.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Mon <span className="text-[#00ff87]">Parcours</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                L'évolution d'une passion pour l'IA vers l'entrepreneuriat tech
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className={`flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-black/30 rounded-2xl p-6 border border-[#00ff87]/20 backdrop-blur-sm">
                      <span className="text-[#00ff87] text-2xl font-bold">{item.year}</span>
                      <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-400">{item.description}</p>
                    </div>
                  </div>
                  <div className="relative flex items-center justify-center">
                    <div className="w-4 h-4 bg-[#00ff87] rounded-full border-4 border-[#0a0f0a] z-10"></div>
                    {index < timeline.length - 1 && (
                      <div className="absolute top-4 w-px h-20 bg-[#00ff87]/30"></div>
                    )}
                  </div>
                  <div className="w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 px-4 bg-black/20">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                  Ma <span className="text-[#00ff87]">Mission</span>
                </h2>
                <p className="text-xl text-gray-400 mb-6 leading-relaxed">
                  Démocratiser l'intelligence artificielle en Algérie et en Afrique du Nord, 
                  en rendant ces technologies avancées accessibles à tous les secteurs d'activité.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <i className="ri-check-line text-[#00ff87] text-xl mt-1 mr-4"></i>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">Innovation Locale</h4>
                      <p className="text-gray-400">Développer des solutions IA adaptées au contexte local</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <i className="ri-check-line text-[#00ff87] text-xl mt-1 mr-4"></i>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">Formation Excellence</h4>
                      <p className="text-gray-400">Transmettre les compétences IA de niveau international</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <i className="ri-check-line text-[#00ff87] text-xl mt-1 mr-4"></i>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">Impact Économique</h4>
                      <p className="text-gray-400">Contribuer à la transformation digitale des entreprises</p>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <Image
                  src="https://readdy.ai/api/search-image?query=Professional%20AI%20consultant%20analyzing%20data%20on%20holographic%20displays%2C%20futuristic%20office%20environment%20with%20green%20neon%20accents%2C%20advanced%20technology%20workspace%2C%20modern%20business%20setting%2C%20innovative%20atmosphere&width=600&height=400&seq=mission&orientation=landscape"
                  alt="Mission IA"
                  width={600}
                  height={400}
                  className="rounded-2xl object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 px-4">
          <div className="container mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Prêt à Collaborer ?
              </h2>
              <p className="text-xl text-gray-400 mb-8">
                Discutons de votre prochain projet IA et transformons vos idées en réalité
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <motion.a
                  href="https://t.me/synchronia_labs"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#00ff87]/20 to-[#00ff87]/40 border border-[#00ff87]/50 text-[#00ff87] font-semibold hover:from-[#00ff87]/30 hover:to-[#00ff87]/50 hover:shadow-[0_0_30px_#00ff87/30] transition-all duration-300 whitespace-nowrap"
                >
                  <i className="ri-telegram-fill mr-2"></i>
                  Contactez-moi
                </motion.a>
                <motion.a
                  href="https://github.com/agent47-coder"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-2xl border border-[#00ff87]/50 text-white hover:bg-[#00ff87]/10 transition-all duration-300 whitespace-nowrap"
                >
                  <i className="ri-github-fill mr-2"></i>
                  Voir mes Projets
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;