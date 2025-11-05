import React, { useState, useEffect } from 'react';
import { Moon, Sun, Github, Linkedin, Mail, ExternalLink, Code, Database, Layout, Server } from 'lucide-react';

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with Flask backend, React frontend, and PostgreSQL database. Features include user authentication, product management, and payment integration.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
      tech: ['Flask', 'React', 'PostgreSQL', 'SQLAlchemy'],
      github: '#',
      live: '#'
    },
    {
      id: 2,
      title: 'Task Management System',
      description: 'Real-time collaborative task management app with role-based access control. Built with Flask REST API and React with state management.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      tech: ['Flask', 'JavaScript', 'PostgreSQL', 'HTML/CSS'],
      github: '#',
      live: '#'
    },
    {
      id: 3,
      title: 'Money Transfer',
      description: 'Wallet deposit, withdraw and sending funds to other wallets. Features: interactive charts, real-time updates, and export functionality.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      tech: ['React', 'Flask', 'PostgreSQL', 'SQLAlchemy'],
      github: '#',
      live: '#'
    }
  ]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const skills = [
    { name: 'Python (Flask)', icon: <Code className="w-8 h-8" />, category: 'Backend' },
    { name: 'JavaScript', icon: <Code className="w-8 h-8" />, category: 'Frontend' },
    { name: 'React', icon: <Layout className="w-8 h-8" />, category: 'Frontend' },
    { name: 'HTML/CSS', icon: <Layout className="w-8 h-8" />, category: 'Frontend' },
    { name: 'PostgreSQL', icon: <Database className="w-8 h-8" />, category: 'Database' },
    { name: 'SQLAlchemy', icon: <Server className="w-8 h-8" />, category: 'Backend' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message sent! Name: ${formData.name}, Email: ${formData.email}`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-black' : 'bg-white'}`}>
      <style>{`
        .gradient-text {
          background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .nav-link {
          position: relative;
          transition: all 0.3s ease;
        }
        
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
          transition: width 0.3s ease;
        }
        
        .nav-link:hover::after,
        .nav-link.active::after {
          width: 100%;
        }
        
        .project-card {
          transition: all 0.3s ease;
        }
        
        .project-card:hover {
          transform: translateY(-8px);
        }
        
        .skill-card {
          transition: all 0.3s ease;
        }
        
        .skill-card:hover {
          transform: scale(1.05);
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 ${darkMode ? 'bg-black/90' : 'bg-white/90'} backdrop-blur-sm border-b ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold gradient-text">DevPortfolio</h1>
          
          <div className="hidden md:flex space-x-8">
            {['home', 'about', 'skills', 'projects', 'contact'].map(section => (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className={`nav-link capitalize ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-black'} ${activeSection === section ? 'active' : ''}`}
              >
                {section}
              </button>
            ))}
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition-colors ${darkMode ? 'bg-gray-800 text-orange-500 hover:bg-gray-700' : 'bg-gray-100 text-orange-600 hover:bg-gray-200'}`}
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      {activeSection === 'home' && (
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-6 animate-fade-in">
              <h2 className={`text-6xl md:text-8xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
                Hi, I'm <span className="gradient-text">Stephen Njenga Mwangi.</span>
              </h2>
              <p className={`text-2xl md:text-3xl ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                An Intermediate Full-Stack Developer
              </p>
              <p className={`max-w-2xl mx-auto text-lg ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
                Specialized in building modern web applications with Python, React, and PostgreSQL
              </p>
              <div className="flex justify-center space-x-4 pt-6">
                <a href="https://github.com/Bessmack" target='blank' className="p-3 rounded-full bg-gradient-to-r from-orange-600 to-orange-500 text-white hover:shadow-lg transition-all">
                  <Github className="w-6 h-6" />
                </a>
                <a href="https://www.linkedin.com/in/stephen-njenga-b93124351/" target='blank' className="p-3 rounded-full bg-gradient-to-r from-orange-600 to-orange-500 text-white hover:shadow-lg transition-all">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="" className="p-3 rounded-full bg-gradient-to-r from-orange-600 to-orange-500 text-white hover:shadow-lg transition-all">
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* About Section */}
      {activeSection === 'about' && (
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className={`text-5xl font-bold mb-12 text-center ${darkMode ? 'text-white' : 'text-black'}`}>
              About <span className="gradient-text">Me</span>
            </h2>
            <div className={`${darkMode ? 'bg-gray-900' : 'bg-gray-50'} rounded-2xl p-8 space-y-6`}>
              <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                I'm a passionate junior full-stack developer with a strong foundation in modern web technologies. 
                My journey in software development has equipped me with expertise in building scalable web applications 
                from the ground up.
              </p>
              <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                I specialize in creating robust backend systems with Flask and SQLAlchemy, crafting intuitive user 
                interfaces with React, and managing complex data with PostgreSQL. I'm constantly learning and evolving, 
                staying up-to-date with the latest industry trends and best practices.
              </p>
              <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                When I'm not coding, you can find me contributing to open-source projects, exploring new frameworks, 
                or sharing knowledge with the developer community.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Skills Section */}
      {activeSection === 'skills' && (
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className={`text-5xl font-bold mb-12 text-center ${darkMode ? 'text-white' : 'text-black'}`}>
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className={`skill-card ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} rounded-xl p-6 text-center`}
                >
                  <div className="flex justify-center mb-4 text-orange-500">
                    {skill.icon}
                  </div>
                  <h3 className={`text-xl font-semibold mb-2 ${darkMode ? 'text-white' : 'text-black'}`}>
                    {skill.name}
                  </h3>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {skill.category}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects Section */}
      {activeSection === 'projects' && (
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className={`text-5xl font-bold mb-12 text-center ${darkMode ? 'text-white' : 'text-black'}`}>
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className={`project-card ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} rounded-xl overflow-hidden`}
                >
                  <div className="relative group">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  
                  <div className="p-6 space-y-4">
                    <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>
                      {project.title}
                    </h3>
                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, index) => (
                        <span
                          key={index}
                          className={`px-3 py-1 rounded-full text-sm ${darkMode ? 'bg-orange-900/30 text-orange-400' : 'bg-orange-100 text-orange-700'}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex space-x-4 pt-4">
                      <a
                        href={project.github}
                        className="flex items-center space-x-2 text-orange-500 hover:text-orange-600 transition-colors"
                      >
                        <Github className="w-5 h-5" />
                        <span>Code</span>
                      </a>
                      <a
                        href={project.live}
                        className="flex items-center space-x-2 text-orange-500 hover:text-orange-600 transition-colors"
                      >
                        <ExternalLink className="w-5 h-5" />
                        <span>Live</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      {activeSection === 'contact' && (
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className={`text-5xl font-bold mb-12 text-center ${darkMode ? 'text-white' : 'text-black'}`}>
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <div className={`${darkMode ? 'bg-gray-900' : 'bg-gray-50'} rounded-2xl p-8`}>
              <div className="space-y-6">
                <p>Phone <span className="gradient-text">Number:</span> +254 700542315</p>
                <p>Git<span className="gradient-text">Hub:</span><a href="https://github.com/Bessmack" target='blank'> https://github.com/Bessmack</a></p>    
                <p><span className="gradient-text">Linked</span>In: <a href="https://www.linkedin.com/in/stephen-njenga-b93124351/" target='blank'>https://www.linkedin.com/in/stephen-njenga-b93124351/</a></p>
                <p>Email: jenwied4lif@gmail.com</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className={`border-t ${darkMode ? 'border-gray-800 bg-black' : 'border-gray-200 bg-white'} py-8`}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
            © 2025 DevPortfolio. Built with React & passion.
          </p>
        </div>
      </footer>
    </div>
  );
}