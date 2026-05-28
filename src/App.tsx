import { useState } from 'react';
import { Menu, X, Phone, ArrowRight, Check, ChevronDown, MapPin, Mail } from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    service: '',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setContactForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
    setContactForm({ name: '', phone: '', email: '', location: '', service: '', message: '' });
    setPrivacyAccepted(false);
  };

  const services = [
    {
      title: 'Dacharbeiten',
      description: 'Fachgerechte Arbeiten rund ums Dach – von der Eindeckung bis zur Sanierung.',
      items: ['Dacheindeckungen', 'Dachsanierungen', 'Reparaturen'],
    },
    {
      title: 'Zimmerei',
      description: 'Holzkonstruktionen, Dachstühle und klassische Zimmererarbeiten mit sauberer Ausführung.',
      items: ['Dachstühle', 'Holzkonstruktionen', 'Aufstockungen'],
    },
    {
      title: 'Spenglerarbeiten',
      description: 'Metallarbeiten am Dach für langlebige und funktionale Lösungen.',
      items: ['Dachrinnen', 'Blechanschlüsse', 'Verkleidungen'],
    },
    {
      title: 'Planungen',
      description: 'Durchdachte Planung für individuelle Bauvorhaben und präzise Umsetzung.',
      items: ['Beratung', 'Aufmaß', 'Projektplanung'],
    },
    {
      title: 'Gerüstbau & Dachinspektion',
      description: 'Sichere Zugänge und professionelle Prüfung von Dachflächen und Konstruktionen.',
      items: ['Gerüststellung', 'Dachkontrolle', 'Sichere Arbeitsbereiche'],
    },
    {
      title: 'Kranverleih & Baumfällarbeiten',
      description: 'Kranunterstützung und praktische Lösungen für anspruchsvolle Montage- und Außenarbeiten.',
      items: ['Kranverleih', 'Montagehilfe', 'Baumfällarbeiten'],
    },
  ];

  const processSteps = [
    { step: 1, title: 'Kontaktaufnahme', desc: 'Sie rufen an oder schildern Ihr Vorhaben kurz.' },
    { step: 2, title: 'Beratung & Besichtigung', desc: 'Vor Ort werden Maße, Zustand und Anforderungen geprüft.' },
    { step: 3, title: 'Planung & Angebot', desc: 'Die passende Lösung wird geplant und nachvollziehbar angeboten.' },
    { step: 4, title: 'Ausführung', desc: 'Die Arbeiten werden sauber, strukturiert und fachgerecht umgesetzt.' },
    { step: 5, title: 'Übergabe', desc: 'Nach Abschluss wird das Ergebnis geprüft und übergeben.' },
  ];

  const projects = [
    { title: 'Dachstuhl für Wohnhaus', category: 'Zimmerei', desc: 'Stabile Holzkonstruktion' },
    { title: 'Dachsanierung im Bestand', category: 'Dacharbeiten', desc: 'Neue Eindeckung und Schutz' },
    { title: 'Spenglerarbeiten am Steildach', category: 'Spenglerarbeiten', desc: 'Saubere Anschlüsse' },
    { title: 'Gerüst für Dacharbeiten', category: 'Gerüstbau', desc: 'Sicherer Arbeitszugang' },
    { title: 'Kranunterstützung bei Montage', category: 'Kranverleih', desc: 'Präzises Heben' },
    { title: 'Baumfällarbeiten mit Kran', category: 'Außenarbeiten', desc: 'Kontrollierte Umsetzung' },
  ];

  const whyUs = [
    'Handwerkliche Qualität',
    'Direkter Kontakt',
    'Regionale Verankerung',
    'Breites Leistungsspektrum',
    'Von Planung bis Ausführung',
  ];

  const faqItems = [
    { q: 'Welche Leistungen bietet Holzbau Dorsch an?', a: 'Wir bieten Dacharbeiten, Zimmerei, Spenglerarbeiten, Gerüstbau, Planungen, Kranverleih und Baumfällarbeiten an.' },
    { q: 'In welcher Region arbeitet das Unternehmen?', a: 'Holzbau Dorsch ist ansässig in Oberspiesheim und arbeitet im Raum Schweinfurt und Mainfranken.' },
    { q: 'Kann man ein Angebot per E-Mail bekommen?', a: 'Am besten telefonisch oder vor Ort, da jedes Projekt individuell ist. Wir besprechen gerne die Details persönlich.' },
    { q: 'Sind auch Dachsanierungen möglich?', a: 'Ja, Dachsanierungen sind eine unserer Kernleistungen – von der Planung bis zur kompletten Umsetzung.' },
    { q: 'Übernimmt Holzbau Dorsch auch Planungen?', a: 'Ja, wir bieten umfangreiche Planungsleistungen inklusive Beratung und Aufmaß.' },
    { q: 'Gibt es Kranverleih?', a: 'Ja, wir vermieten Kräne und unterstützen bei anspruchsvollen Montagearbeiten.' },
    { q: 'Sind kleinere Reparaturen möglich?', a: 'Ja, wir führen gerne auch kleinere Reparaturen und Instandhaltungsarbeiten durch.' },
    { q: 'Wie nimmt man am besten Kontakt auf?', a: 'Bitte rufen Sie an unter 09723/1612 oder 0170/3125570. Wir beraten Sie gerne persönlich.' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3" aria-label="Zur Startseite">
            <img src="/image.png" alt="Holzbau Dorsch" className="h-10 object-contain" />
            <div className="hidden sm:block">
              <p className="font-bold text-brand-darkblue text-lg">Holzbau Dorsch</p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            <a href="#leistungen" className="text-brand-black hover:text-brand-yellow transition">Leistungen</a>
            <a href="#ablauf" className="text-brand-black hover:text-brand-yellow transition">Ablauf</a>
            <a href="#projekte" className="text-brand-black hover:text-brand-yellow transition">Referenzen</a>
            <a href="#bilder" className="text-brand-black hover:text-brand-yellow transition">Bilder</a>
            <a href="#warum" className="text-brand-black hover:text-brand-yellow transition">Über uns</a>
            <a href="#kontakt" className="text-brand-black hover:text-brand-yellow transition">Kontakt</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href="tel:097231612" className="flex items-center gap-2 text-brand-darkblue font-medium hover:text-brand-yellow transition">
              <Phone size={18} />
              09723/1612
            </a>
            <a href="#kontakt" className="bg-brand-yellow text-brand-black px-6 py-2 rounded font-medium hover:bg-brand-yellowsoft transition">
              Projekt anfragen
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
            aria-label={mobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-brand-lightbg border-t border-brand-border">
            <div className="px-4 py-4 space-y-3">
              <a href="#leistungen" onClick={() => setMobileMenuOpen(false)} className="block text-brand-black hover:text-brand-yellow py-2">Leistungen</a>
              <a href="#ablauf" onClick={() => setMobileMenuOpen(false)} className="block text-brand-black hover:text-brand-yellow py-2">Ablauf</a>
              <a href="#projekte" onClick={() => setMobileMenuOpen(false)} className="block text-brand-black hover:text-brand-yellow py-2">Referenzen</a>
              <a href="#bilder" onClick={() => setMobileMenuOpen(false)} className="block text-brand-black hover:text-brand-yellow py-2">Bilder</a>
              <a href="#warum" onClick={() => setMobileMenuOpen(false)} className="block text-brand-black hover:text-brand-yellow py-2">Über uns</a>
              <a href="#kontakt" onClick={() => setMobileMenuOpen(false)} className="block text-brand-black hover:text-brand-yellow py-2">Kontakt</a>
              <a href="tel:097231612" onClick={() => setMobileMenuOpen(false)} className="block text-brand-yellow font-medium py-2">Anrufen: 09723/1612</a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative min-h-[760px] md:h-[90vh] overflow-hidden">
        <div className="absolute inset-0">
          <img src="/image.png" alt="Hero background" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-darkblue via-brand-darkblue/80 to-brand-darkblue/60"></div>
        </div>

        <div className="relative min-h-[760px] md:h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-start py-20 md:py-0">
          <div className="max-w-2xl animate-fadeIn">
            <div className="inline-block bg-brand-yellow/20 border border-brand-yellow px-4 py-2 rounded mb-6">
              <p className="text-brand-yellow text-sm font-medium">Zimmerei · Dacharbeiten · Kranverleih</p>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              <span className="text-brand-yellow">Holzbau</span>, Dacharbeiten und Zimmerei aus Oberspiesheim.
            </h1>

            <p className="text-lg text-white/90 mb-8 leading-relaxed max-w-xl">
              Holzbau Dorsch GmbH verbindet traditionelles Zimmererhandwerk mit moderner Ausführung – für Dacharbeiten, Zimmerei, Spenglerarbeiten, Planungen, Gerüstbau und Kranverleih im Raum Schweinfurt.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="#kontakt" className="bg-brand-yellow text-brand-black px-8 py-3 rounded font-medium hover:bg-brand-yellowsoft transition transform hover:translate-y-[-2px]">
                Projekt anfragen
              </a>
              <a href="tel:097231612" className="border-2 border-brand-yellow text-brand-yellow px-8 py-3 rounded font-medium hover:bg-brand-yellow hover:text-brand-black transition">
                Direkt anrufen
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/20">
              <div>
                <p className="text-brand-yellow font-bold text-xl">Landkreis Schweinfurt</p>
                <p className="text-white/80 text-sm">Regionale Nähe</p>
              </div>
              <div>
                <p className="text-brand-yellow font-bold text-xl">Zimmerei & Dacharbeiten</p>
                <p className="text-white/80 text-sm">Kern-Leistungen</p>
              </div>
              <div>
                <p className="text-brand-yellow font-bold text-xl">Planung bis Umsetzung</p>
                <p className="text-white/80 text-sm">Komplette Lösung</p>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Service Card */}
        <div className="absolute right-0 bottom-20 hidden lg:block animate-slideUp">
          <div className="bg-white shadow-2xl rounded-lg p-8 mr-8 w-72">
            <h3 className="font-bold text-brand-darkblue mb-6 text-lg">Leistungen auf einen Blick</h3>
            <div className="space-y-3">
              {['Dacharbeiten', 'Zimmerei', 'Spenglerarbeiten', 'Gerüstbau', 'Kranverleih'].map((service) => (
                <div key={service} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-brand-yellow rounded-full"></div>
                  <p className="text-brand-black text-sm">{service}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-brand-darkblue py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-brand-yellow font-bold text-lg">Meisterbetrieb</p>
              <p className="text-white/80 text-sm">Fachkompetenz</p>
            </div>
            <div className="text-center">
              <p className="text-brand-yellow font-bold text-lg">Regionale Nähe</p>
              <p className="text-white/80 text-sm">Persönlicher Kontakt</p>
            </div>
            <div className="text-center">
              <p className="text-brand-yellow font-bold text-lg">Fachgerechte Ausführung</p>
              <p className="text-white/80 text-sm">Handwerkskunst</p>
            </div>
            <div className="text-center">
              <p className="text-brand-yellow font-bold text-lg">Persönlicher Service</p>
              <p className="text-white/80 text-sm">Direkter Kontakt</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="leistungen" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-darkblue mb-4">
              Leistungen rund um Holzbau und Dach
            </h2>
            <p className="text-lg text-brand-black/70 max-w-2xl mx-auto">
              Von der Planung bis zur Ausführung – Lösungen für Dach, Holzbau und Montage.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="group bg-brand-warmwhite p-8 rounded-lg border border-brand-border hover:shadow-lg hover:translate-y-[-4px] transition duration-300"
              >
                <div className="h-1 w-12 bg-brand-yellow group-hover:w-20 transition-all duration-300 mb-4"></div>
                <h3 className="text-xl font-bold text-brand-darkblue mb-3">{service.title}</h3>
                <p className="text-brand-black/80 mb-4 leading-relaxed">{service.description}</p>
                <div className="space-y-2">
                  {service.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check size={18} className="text-brand-yellow flex-shrink-0 mt-0.5" />
                      <span className="text-brand-black/90 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section id="ablauf" className="py-20 bg-brand-lightbg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-darkblue mb-4">So läuft ein Projekt ab</h2>
            <p className="text-lg text-brand-black/70">Eine transparente und strukturierte Vorgehensweise</p>
          </div>

          <div className="grid md:grid-cols-5 gap-8 mb-12">
            {processSteps.map((step, idx) => (
              <div key={idx} className="relative">
                <div className="bg-white rounded-lg p-6 border border-brand-border h-full">
                  <div className="w-12 h-12 bg-brand-yellow rounded-full flex items-center justify-center text-brand-black font-bold text-lg mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-brand-darkblue mb-2">{step.title}</h3>
                  <p className="text-brand-black/80 text-sm leading-relaxed">{step.desc}</p>
                </div>
                {idx < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/4 -right-4 w-8 h-8">
                    <ArrowRight className="text-brand-yellow" size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center">
            <a href="#kontakt" className="bg-brand-darkblue text-white px-8 py-3 rounded font-medium hover:bg-brand-darkblue/90 transition">
              Projekt besprechen
            </a>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projekte" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-darkblue mb-4">Typische Projekte</h2>
            <p className="text-lg text-brand-black/70 max-w-2xl mx-auto mb-4">
              Beispielhafte Anwendungsfälle / Demo – keine echten Referenzen.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-brand-warmwhite p-6 rounded-lg border border-brand-border hover:shadow-md transition">
                <div className="inline-block bg-brand-yellow/10 px-3 py-1 rounded text-brand-yellow text-xs font-medium mb-3">
                  {project.category}
                </div>
                <h3 className="text-lg font-bold text-brand-darkblue mb-2">{project.title}</h3>
                <p className="text-brand-black/80 text-sm">{project.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE SECTION */}
      <section id="bilder" className="py-20 bg-brand-lightbg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-brand-darkblue mb-6">Einblicke in die Arbeit</h2>
              <p className="text-lg text-brand-black/80 leading-relaxed">
                Ein visueller Eindruck von Holzbau, Dacharbeiten und handwerklicher Ausführung.
              </p>
            </div>
            <div className="overflow-hidden rounded-lg border border-brand-border bg-white shadow-lg">
              <img
                src="/images/holzbau-dorsch-einblick.avif"
                alt="Einblick in die Arbeit von Holzbau Dorsch"
                className="h-full max-h-[520px] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHY US SECTION */}
      <section id="warum" className="py-20 bg-brand-darkblue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">Warum Holzbau Dorsch?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {whyUs.map((reason, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-brand-yellow rounded-full flex-shrink-0 mt-1"></div>
                  <p className="text-lg text-white/90">{reason}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 bg-brand-lightbg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-darkblue mb-6">
            Ein Bauvorhaben beginnt mit einem Gespräch.
          </h2>
          <p className="text-lg text-brand-black/80 mb-12 leading-relaxed">
            Für konkrete Angebote ist ein persönlicher Austausch sinnvoll. Rufen Sie an oder vereinbaren Sie einen Termin vor Ort.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:097231612" className="bg-brand-yellow text-brand-black px-8 py-3 rounded font-medium hover:bg-brand-yellowsoft transition">
              Jetzt anrufen
            </a>
            <a href="#kontakt" className="border-2 border-brand-darkblue text-brand-darkblue px-8 py-3 rounded font-medium hover:bg-brand-darkblue hover:text-white transition">
              Kontakt aufnehmen
            </a>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-brand-darkblue mb-12 text-center">Häufig gestellte Fragen</h2>
          <div className="space-y-4">
            {faqItems.map((item, idx) => (
              <div key={idx} className="border border-brand-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setOpenAccordion(openAccordion === idx ? null : idx)}
                  className="w-full px-6 py-4 bg-brand-warmwhite text-left flex items-center justify-between hover:bg-brand-lightbg transition"
                >
                  <p className="font-medium text-brand-darkblue">{item.q}</p>
                  <ChevronDown
                    size={20}
                    className={`text-brand-yellow transition-transform ${openAccordion === idx ? 'rotate-180' : ''}`}
                  />
                </button>
                {openAccordion === idx && (
                  <div className="px-6 py-4 bg-white border-t border-brand-border">
                    <p className="text-brand-black/80">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="kontakt" className="py-20 bg-brand-lightbg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-brand-darkblue mb-12 text-center">Kontakt</h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <div className="bg-white p-8 rounded-lg border border-brand-border">
                <h3 className="font-bold text-xl text-brand-darkblue mb-6">Holzbau Dorsch GmbH</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="text-brand-yellow flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="font-medium text-brand-darkblue">Adresse</p>
                      <p className="text-brand-black/80 text-sm">Spiesheimer Straße 13</p>
                      <p className="text-brand-black/80 text-sm">97509 Oberspiesheim</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="text-brand-yellow flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="font-medium text-brand-darkblue">Telefon</p>
                      <a href="tel:097231612" className="block text-brand-yellow hover:text-brand-yellowsoft transition">09723/1612</a>
                      <a href="tel:01703125570" className="block text-brand-black/80 text-sm hover:text-brand-yellow transition">Mobil: 0170/3125570</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="text-brand-yellow flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="font-medium text-brand-darkblue">Fax</p>
                      <p className="text-brand-black/80 text-sm">09723/934904</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleFormSubmit} className="bg-white p-8 rounded-lg border border-brand-border">
                <h3 className="font-bold text-xl text-brand-darkblue mb-6">Projekt anfragen</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-darkblue mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={contactForm.name}
                      onChange={handleFormChange}
                      required
                      autoComplete="name"
                      className="w-full px-4 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-yellow"
                      placeholder="Ihr Name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-brand-darkblue mb-2">Telefon *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={contactForm.phone}
                      onChange={handleFormChange}
                      required
                      autoComplete="tel"
                      className="w-full px-4 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-yellow"
                      placeholder="Ihre Telefonnummer"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-brand-darkblue mb-2">E-Mail (optional)</label>
                    <input
                      type="email"
                      name="email"
                      value={contactForm.email}
                      onChange={handleFormChange}
                      autoComplete="email"
                      className="w-full px-4 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-yellow"
                      placeholder="Ihre E-Mail"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-brand-darkblue mb-2">Ort / PLZ</label>
                    <input
                      type="text"
                      name="location"
                      value={contactForm.location}
                      onChange={handleFormChange}
                      autoComplete="postal-code"
                      className="w-full px-4 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-yellow"
                      placeholder="Ort oder Postleitzahl"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-brand-darkblue mb-2">Gewünschte Leistung</label>
                    <select
                      name="service"
                      value={contactForm.service}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-yellow"
                    >
                      <option value="">-- Bitte wählen --</option>
                      <option value="dacharbeiten">Dacharbeiten</option>
                      <option value="zimmerei">Zimmerei</option>
                      <option value="spenglerarbeiten">Spenglerarbeiten</option>
                      <option value="planung">Planung</option>
                      <option value="geruest">Gerüstbau</option>
                      <option value="kranverleih">Kranverleih</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-brand-darkblue mb-2">Nachricht</label>
                    <textarea
                      name="message"
                      value={contactForm.message}
                      onChange={handleFormChange}
                      rows={4}
                      className="w-full px-4 py-2 border border-brand-border rounded focus:outline-none focus:border-brand-yellow resize-none"
                      placeholder="Kurzbeschreibung Ihres Anliegens"
                    ></textarea>
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="privacy"
                      required
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="mt-1"
                    />
                    <label htmlFor="privacy" className="text-xs text-brand-black/70">
                      Ich akzeptiere die Datenschutzrichtlinien und möchte kontaktiert werden.
                    </label>
                  </div>

                  <button type="submit" className="w-full bg-brand-yellow text-brand-black py-3 rounded font-medium hover:bg-brand-yellowsoft transition">
                    Anfrage senden
                  </button>

                  {formSubmitted && (
                    <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded text-sm" role="status" aria-live="polite">
                      Danke – Ihre Anfrage wurde vorbereitet. Für konkrete Angebote empfehlen wir zusätzlich den direkten telefonischen Kontakt.
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section id="impressum" className="sr-only" aria-label="Impressum">
        Holzbau Dorsch GmbH, Spiesheimer Straße 13, 97509 Oberspiesheim.
      </section>
      <section id="datenschutz" className="sr-only" aria-label="Datenschutz">
        Datenschutz-Hinweis zur Kontaktaufnahme mit Holzbau Dorsch GmbH.
      </section>

      {/* FOOTER */}
      <footer className="bg-brand-darkblue text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-white/20">
            <div>
              <h4 className="font-bold mb-4">Holzbau Dorsch GmbH</h4>
              <p className="text-white/80 text-sm">Spiesheimer Straße 13</p>
              <p className="text-white/80 text-sm">97509 Oberspiesheim</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Kontakt</h4>
              <p className="text-white/80 text-sm">Tel.: 09723/1612</p>
              <p className="text-white/80 text-sm">Mobil: 0170/3125570</p>
              <p className="text-white/80 text-sm">Fax: 09723/934904</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Schnelllinks</h4>
              <a href="#leistungen" className="block text-white/80 text-sm hover:text-brand-yellow transition">Leistungen</a>
              <a href="#ablauf" className="block text-white/80 text-sm hover:text-brand-yellow transition">Ablauf</a>
              <a href="#bilder" className="block text-white/80 text-sm hover:text-brand-yellow transition">Bilder</a>
              <a href="#kontakt" className="block text-white/80 text-sm hover:text-brand-yellow transition">Kontakt</a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center text-white/80 text-xs">
            <p>&copy; 2024 Holzbau Dorsch GmbH</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <a href="#impressum" className="hover:text-brand-yellow transition">Impressum</a>
              <a href="#datenschutz" className="hover:text-brand-yellow transition">Datenschutz</a>
            </div>
            <p className="mt-4 sm:mt-0 text-center sm:text-right">
              <em className="text-white/60 text-xs">Demo-Projekt / inoffizielle Website-Vorschau – nicht die offizielle Website.</em>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
