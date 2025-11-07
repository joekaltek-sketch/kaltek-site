'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { 
  Code2, 
  Zap, 
  Brain, 
  BarChart3, 
  Cloud, 
  Users,
  Menu,
  X,
  ArrowRight,
  CheckCircle2,
  Linkedin,
  Facebook,
  Instagram,
  MessageCircle,
  Mail,
  MapPin,
  Phone
} from 'lucide-react'

// Company Information
const COMPANY_INFO = {
  name: 'Kaltek',
  email: 'contact@kaltek.com',
  phone: '+234 (0) XXX XXX XXXX', // Update with real phone
  address: 'Lagos, Nigeria', // Update with real address
  whatsapp: 'https://wa.me/234XXXXXXXXXX', // Update with real WhatsApp
  social: {
    linkedin: 'https://linkedin.com/company/kaltek',
    facebook: 'https://facebook.com/kaltek',
    instagram: 'https://instagram.com/kaltek',
  }
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })

  // Smooth scroll to section
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  // Handle form submission
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, integrate with email service (Resend, SendGrid, etc.)
    console.log('Form submitted:', formData)
    alert('Merci! Nous vous recontacterons bientôt.')
    setFormData({ name: '', email: '', company: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="#" className="flex items-center gap-2">
              <Image 
                src="/images/logo.png" 
                alt="Kaltek Logo" 
                width={40} 
                height={40}
                className="w-10 h-10"
              />
              <span className="text-xl font-bold text-gray-900">{COMPANY_INFO.name}</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <button 
                onClick={() => scrollToSection('accueil')}
                className="text-gray-600 hover:text-violet-600 transition-colors"
              >
                Accueil
              </button>
              <button 
                onClick={() => scrollToSection('apropos')}
                className="text-gray-600 hover:text-violet-600 transition-colors"
              >
                À propos
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="text-gray-600 hover:text-violet-600 transition-colors"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('temoignages')}
                className="text-gray-600 hover:text-violet-600 transition-colors"
              >
                Témoignages
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-gray-600 hover:text-violet-600 transition-colors"
              >
                Contact
              </button>
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Button 
                onClick={() => scrollToSection('contact')}
                className="bg-violet-600 hover:bg-violet-700 text-white"
              >
                Demander votre audit gratuit
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <button 
                onClick={() => scrollToSection('accueil')}
                className="block w-full text-left px-4 py-2 text-gray-600 hover:text-violet-600"
              >
                Accueil
              </button>
              <button 
                onClick={() => scrollToSection('apropos')}
                className="block w-full text-left px-4 py-2 text-gray-600 hover:text-violet-600"
              >
                À propos
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="block w-full text-left px-4 py-2 text-gray-600 hover:text-violet-600"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('temoignages')}
                className="block w-full text-left px-4 py-2 text-gray-600 hover:text-violet-600"
              >
                Témoignages
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-4 py-2 text-gray-600 hover:text-violet-600"
              >
                Contact
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        id="accueil"
        className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/hero-bg.png"
            alt="Hero Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/80 to-white/40"></div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Automatiser.<br />
                <span className="text-violet-600">Innover.</span><br />
                Progresser.
              </h1>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Kaltek développe des logiciels sur mesure et intègre l'intelligence artificielle pour aider les entreprises à automatiser leurs tâches et accélérer leur croissance.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button 
                  onClick={() => scrollToSection('services')}
                  className="bg-violet-600 hover:bg-violet-700 text-white text-base px-8 py-6"
                >
                  Découvrir nos solutions
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  onClick={() => scrollToSection('contact')}
                  variant="outline"
                  className="border-violet-600 text-violet-600 hover:bg-violet-50 text-base px-8 py-6"
                >
                  Demander votre audit gratuit
                </Button>
              </div>
            </div>

            {/* Right Visual */}
            <div className="hidden md:flex justify-center items-center">
              <div className="relative w-full h-96">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 to-blue-600/20 rounded-3xl blur-3xl"></div>
                <div className="relative bg-gradient-to-br from-violet-600 to-blue-600 rounded-3xl p-8 text-white flex flex-col justify-center items-center h-full">
                  <Brain className="w-24 h-24 mb-4 opacity-80" />
                  <p className="text-center text-lg font-semibold">Intelligence Artificielle</p>
                  <p className="text-center text-sm opacity-80 mt-2">Automatisation intelligente</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="apropos" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              À propos de {COMPANY_INFO.name}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kaltek est une agence technologique spécialisée dans le développement de logiciels sur mesure et l'intégration de solutions d'intelligence artificielle.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <p className="text-lg text-gray-600 leading-relaxed">
                Notre mission : aider les entreprises à automatiser leurs opérations, améliorer leur productivité et passer au niveau supérieur grâce à la technologie.
              </p>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-violet-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Innovation</h3>
                    <p className="text-gray-600">Solutions technologiques avant-gardistes</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-violet-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Efficacité</h3>
                    <p className="text-gray-600">Optimisation des processus métiers</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-violet-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Précision</h3>
                    <p className="text-gray-600">Développement rigoureux et testé</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-violet-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Progrès</h3>
                    <p className="text-gray-600">Accompagnement continu de votre croissance</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-violet-600 to-blue-600 rounded-3xl p-12 text-white">
              <h3 className="text-2xl font-bold mb-6">Notre processus</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold">1</div>
                  <div>
                    <p className="font-semibold">Analyse</p>
                    <p className="text-sm opacity-80">Compréhension de vos besoins</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold">2</div>
                  <div>
                    <p className="font-semibold">Développement</p>
                    <p className="text-sm opacity-80">Création de solutions sur mesure</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold">3</div>
                  <div>
                    <p className="font-semibold">Intégration IA</p>
                    <p className="text-sm opacity-80">Déploiement d'intelligence artificielle</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold">4</div>
                  <div>
                    <p className="font-semibold">Support</p>
                    <p className="text-sm opacity-80">Maintenance et optimisation continue</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Nos services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Des solutions complètes pour transformer votre entreprise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <Card className="p-8 hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-gray-50 to-white">
              <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-6">
                <Code2 className="w-6 h-6 text-violet-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Création de logiciels sur mesure
              </h3>
              <p className="text-gray-600">
                Applications web et mobiles adaptées aux besoins spécifiques de chaque entreprise.
              </p>
            </Card>

            {/* Service 2 */}
            <Card className="p-8 hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-gray-50 to-white">
              <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-6">
                <Brain className="w-6 h-6 text-violet-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Intégration d'intelligence artificielle
              </h3>
              <p className="text-gray-600">
                Déploiement de modèles IA pour automatiser la prise de décision et l'analyse de données.
              </p>
            </Card>

            {/* Service 3 */}
            <Card className="p-8 hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-gray-50 to-white">
              <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-violet-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Automatisation des processus métiers
              </h3>
              <p className="text-gray-600">
                Automatiser les tâches répétitives et connecter différents outils internes.
              </p>
            </Card>

            {/* Service 4 */}
            <Card className="p-8 hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-gray-50 to-white">
              <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-6">
                <Cloud className="w-6 h-6 text-violet-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Solutions cloud et maintenance
              </h3>
              <p className="text-gray-600">
                Hébergement sécurisé, sauvegarde, support et optimisation continue.
              </p>
            </Card>

            {/* Service 5 */}
            <Card className="p-8 hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-gray-50 to-white">
              <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-6">
                <BarChart3 className="w-6 h-6 text-violet-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Conseil & accompagnement digital
              </h3>
              <p className="text-gray-600">
                Diagnostic, stratégie et suivi de transformation numérique.
              </p>
            </Card>

            {/* Service 6 */}
            <Card className="p-8 hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-gray-50 to-white">
              <div className="w-12 h-12 bg-violet-100 rounded-lg flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-violet-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Support client IA
              </h3>
              <p className="text-gray-600">
                Chatbots intelligents et systèmes de support automatisés 24/7.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="temoignages" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Études de cas & Témoignages
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez comment Kaltek a transformé les opérations de nos clients
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <Card className="p-8 border-0 bg-white hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center">
                  <span className="text-violet-600 font-bold">PM</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">PME Commerce</p>
                  <p className="text-sm text-gray-600">Secteur: E-commerce</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "Nous avons développé un CRM IA pour une PME qui a réduit son temps de traitement des leads de 60%. Les résultats ont dépassé nos attentes."
              </p>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
            </Card>

            {/* Testimonial 2 */}
            <Card className="p-8 border-0 bg-white hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center">
                  <span className="text-violet-600 font-bold">ET</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Entreprise Tech</p>
                  <p className="text-sm text-gray-600">Secteur: SaaS</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "L'automatisation de nos processus métiers nous a permis de réduire les coûts opérationnels de 40% en 6 mois."
              </p>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
            </Card>

            {/* Testimonial 3 */}
            <Card className="p-8 border-0 bg-white hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center">
                  <span className="text-violet-600 font-bold">GF</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Groupe Finance</p>
                  <p className="text-sm text-gray-600">Secteur: Services financiers</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "L'intégration d'IA dans notre système de détection de fraude a amélioré la précision de 95%. Un partenaire fiable et innovant."
              </p>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  Prêt à transformer votre entreprise?
                </h2>
                <p className="text-xl text-gray-600">
                  Contactez-nous pour discuter de vos besoins et découvrir comment Kaltek peut vous aider.
                </p>
              </div>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-violet-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-violet-600 hover:underline">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-violet-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Téléphone</p>
                    <a href={`tel:${COMPANY_INFO.phone}`} className="text-violet-600 hover:underline">
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-violet-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Adresse</p>
                    <p className="text-gray-600">{COMPANY_INFO.address}</p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex gap-4">
                  <MessageCircle className="w-6 h-6 text-violet-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">WhatsApp Business</p>
                    <a href={COMPANY_INFO.whatsapp} target="_blank" rel="noopener noreferrer" className="text-violet-600 hover:underline">
                      Contactez-nous sur WhatsApp
                    </a>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="flex gap-4">
                  <Linkedin className="w-6 h-6 text-violet-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">LinkedIn</p>
                    <a href={COMPANY_INFO.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-violet-600 hover:underline">
                      Suivez-nous sur LinkedIn
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">Réseaux sociaux</h3>
                <div className="flex gap-4">
                  <a 
                    href={COMPANY_INFO.social.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-violet-100 transition-colors"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5 text-gray-600 hover:text-violet-600" />
                  </a>
                  <a 
                    href={COMPANY_INFO.social.facebook} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-violet-100 transition-colors"
                    title="Facebook"
                  >
                    <Facebook className="w-5 h-5 text-gray-600 hover:text-violet-600" />
                  </a>
                  <a 
                    href={COMPANY_INFO.social.instagram} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-violet-100 transition-colors"
                    title="Instagram"
                  >
                    <Instagram className="w-5 h-5 text-gray-600 hover:text-violet-600" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Formulaire de contact</h3>
              
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Nom complet
                  </label>
                  <Input
                    type="text"
                    placeholder="Votre nom"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Email
                  </label>
                  <Input
                    type="email"
                    placeholder="votre@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Entreprise
                  </label>
                  <Input
                    type="text"
                    placeholder="Nom de votre entreprise"
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Message
                  </label>
                  <Textarea
                    placeholder="Décrivez votre projet ou vos besoins..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                    className="w-full min-h-32"
                  />
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-violet-600 hover:bg-violet-700 text-white py-6 text-base"
                >
                  Envoyer le message
                </Button>

                <p className="text-sm text-gray-600 text-center">
                  Nous vous recontacterons dans les 24 heures.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Image 
                  src="/images/logo.png" 
                  alt="Kaltek Logo" 
                  width={40} 
                  height={40}
                  className="w-10 h-10"
                />
                <span className="text-xl font-bold">{COMPANY_INFO.name}</span>
              </div>
              <p className="text-gray-400 text-sm">
                Transformez votre entreprise avec la technologie et l'IA.
              </p>
              <div className="flex gap-3 mt-4">
                <a href={COMPANY_INFO.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href={COMPANY_INFO.social.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href={COMPANY_INFO.social.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={() => scrollToSection('accueil')} className="hover:text-white transition-colors">Accueil</button></li>
                <li><button onClick={() => scrollToSection('apropos')} className="hover:text-white transition-colors">À propos</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors">Services</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#services" className="hover:text-white transition-colors">Logiciels sur mesure</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Intelligence Artificielle</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Automatisation</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Solutions Cloud</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">{COMPANY_INFO.email}</a></li>
                <li><a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-white transition-colors">{COMPANY_INFO.phone}</a></li>
                <li className="text-gray-400">{COMPANY_INFO.address}</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
              <p>© 2025 {COMPANY_INFO.name} – Tous droits réservés.</p>
              <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
                <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
                <a href="#" className="hover:text-white transition-colors">Conditions d'utilisation</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
