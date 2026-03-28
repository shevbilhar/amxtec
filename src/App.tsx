import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Shield, 
  Camera, 
  Bell, 
  Zap, 
  Network, 
  Lock, 
  Cpu, 
  Phone, 
  ArrowRight,
  CheckCircle2,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  Instagram
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const heroRef = useRef<HTMLDivElement>(null);
  const bentoRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Atendem residências e empresas?",
      a: "Sim! Oferecemos soluções personalizadas tanto para projetos residenciais quanto para grandes infraestruturas corporativas e industriais."
    },
    {
      q: "Vocês fazem manutenção de sistemas já instalados?",
      a: "Com certeza. Realizamos manutenção preventiva e corretiva, mesmo em sistemas que não foram instalados por nós, após uma avaliação técnica."
    },
    {
      q: "Qual o tempo de garantia dos equipamentos?",
      a: "Trabalhamos apenas com marcas líderes de mercado que oferecem de 1 a 3 anos de garantia. A instalação da AMX TEC também possui garantia própria."
    },
    {
      q: "Como funciona o orçamento?",
      a: "Após o seu contato, agendamos uma visita técnica gratuita para avaliar o local e entender suas necessidades. Em seguida, enviamos uma proposta detalhada."
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Entrance
      const tl = gsap.timeline();
      tl.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.2
      })
      .from('.hero-sub', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.5')
      .from('.hero-cta', {
        scale: 0.8,
        opacity: 0,
        duration: 0.5,
        ease: 'back.out(1.7)'
      }, '-=0.3');

      // Scroll Reveal for Sections
      gsap.utils.toArray('.reveal').forEach((elem: any) => {
        gsap.from(elem, {
          scrollTrigger: {
            trigger: elem,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out'
        });
      });

      // Bento Grid Animation
      gsap.from('.bento-item', {
        scrollTrigger: {
          trigger: bentoRef.current,
          start: 'top 70%'
        },
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out'
      });
    });

    return () => ctx.revert();
  }, []);

  const whatsappLink = "https://wa.me/5567991284930?text=Olá,%20gostaria%20de%20um%20orçamento%20para%20segurança%20eletrônica.";

  return (
    <div className="min-h-screen selection:bg-brand-red selection:text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-lg md:text-2xl font-display font-bold tracking-tight"><span className="text-brand-red">AMXTEC</span> <span className="text-white">Segurança & Tecnologia</span></span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#inicio" className="hover:text-white transition-colors">Início</a>
            <a href="#servicos" className="hover:text-white transition-colors">Serviços</a>
            <a href="#diferenciais" className="hover:text-white transition-colors">Diferenciais</a>
            <a href="#sobre" className="hover:text-white transition-colors">Sobre</a>
          </nav>

          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-red hover:bg-red-700 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all transform hover:scale-105 active:scale-95"
          >
            Orçamento Grátis
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1558383409-ab759c28527a?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-30 scale-110"
            alt="Security Background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-transparent to-brand-black" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8 hero-sub">
            <img src="/logo.png" alt="AMX TEC Logo" className="h-20 md:h-28 w-auto object-contain" />
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
              <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-white/60">Segurança Eletrônica de Elite</span>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-display font-extrabold leading-[0.9] mb-8 hero-title">
            TECNOLOGIA QUE <br />
            <span className="text-brand-red">PROTEGE</span> SEU LEGADO
          </h1>
          
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 hero-sub">
            Soluções inteligentes em segurança eletrônica e infraestrutura para empresas que não abrem mão da excelência e confiabilidade.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 hero-cta">
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-white text-brand-black px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-brand-red hover:text-white transition-all group"
            >
              Falar com Especialista
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#servicos"
              className="w-full sm:w-auto px-8 py-4 rounded-full font-bold border border-white/10 hover:bg-white/5 transition-all"
            >
              Nossos Serviços
            </a>
          </div>
        </div>
      </section>

      {/* Authority Marquee */}
      <section className="py-12 border-y border-white/5 bg-brand-dark overflow-hidden">
        <div className="marquee-content flex gap-12 whitespace-nowrap">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-12">
              <span className="text-2xl font-display font-bold text-white/20 uppercase tracking-tighter">Segurança 24h</span>
              <span className="text-2xl font-display font-bold text-brand-red/40 uppercase tracking-tighter">Monitoramento Inteligente</span>
              <span className="text-2xl font-display font-bold text-white/20 uppercase tracking-tighter">Infraestrutura de Rede</span>
              <span className="text-2xl font-display font-bold text-brand-red/40 uppercase tracking-tighter">Controle de Acesso</span>
            </div>
          ))}
        </div>
      </section>

      {/* Brands Carousel */}
      <section className="py-16 bg-brand-black overflow-hidden border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 mb-10">
          <h4 className="text-center text-xs font-bold uppercase tracking-[0.3em] text-white/30">Marcas que trabalhamos</h4>
        </div>
        <div className="flex marquee-content gap-20 items-center whitespace-nowrap">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex gap-20 items-center">
              <span className="text-3xl font-display font-bold text-white/40 grayscale hover:grayscale-0 transition-all">INTELBRAS</span>
              <span className="text-3xl font-display font-bold text-white/40 grayscale hover:grayscale-0 transition-all">CISCO</span>
              <span className="text-3xl font-display font-bold text-white/40 grayscale hover:grayscale-0 transition-all">COMMSCOPE</span>
              <span className="text-3xl font-display font-bold text-white/40 grayscale hover:grayscale-0 transition-all">FURUKAWA</span>
              <span className="text-3xl font-display font-bold text-white/40 grayscale hover:grayscale-0 transition-all">HIKVISION</span>
              <span className="text-3xl font-display font-bold text-white/40 grayscale hover:grayscale-0 transition-all">DAHUA</span>
              <span className="text-3xl font-display font-bold text-white/40 grayscale hover:grayscale-0 transition-all">UBIQUITI</span>
            </div>
          ))}
        </div>
      </section>

      {/* Bento Grid Diferenciais */}
      <section id="diferenciais" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20 reveal">
          <h2 className="text-4xl md:text-6xl mb-6">Por que escolher a <span className="text-brand-red">AMX TEC</span>?</h2>
          <p className="text-white/50 max-w-2xl mx-auto">Combinamos expertise técnica com as tecnologias mais avançadas do mercado para entregar proteção real.</p>
        </div>

        <div ref={bentoRef} className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[240px]">
          {/* Item 1 */}
          <div className="md:col-span-2 md:row-span-2 bento-item glass rounded-3xl p-10 flex flex-col justify-end relative overflow-hidden group">
            <img 
              src="/protecao-360.png" 
              className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-700"
              alt="Proteção 360"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity z-10">
              <Shield className="w-40 h-40 text-brand-red" />
            </div>
            <div className="relative z-10">
              <h3 className="text-3xl mb-4">Proteção 360º</h3>
              <p className="text-white/60">Integramos câmeras, alarmes e cercas em um único ecossistema de segurança inteligente para sua empresa.</p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="md:col-span-2 bento-item glass rounded-3xl p-8 flex items-center gap-6 group relative overflow-hidden">
            <img 
              src="/tecnologia-ponta.png" 
              className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-700"
              alt="Tecnologia de Ponta"
              referrerPolicy="no-referrer"
            />
            <div className="w-16 h-16 rounded-2xl bg-brand-red/10 flex items-center justify-center shrink-0 group-hover:bg-brand-red transition-colors relative z-10">
              <Cpu className="w-8 h-8 text-brand-red group-hover:text-white" />
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-1">Tecnologia de Ponta</h3>
              <p className="text-sm text-white/50">Equipamentos de última geração com inteligência artificial.</p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="bento-item glass rounded-3xl p-8 flex flex-col justify-between group relative overflow-hidden">
            <img 
              src="/resposta-rapida.png" 
              className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-700"
              alt="Resposta Rápida"
              referrerPolicy="no-referrer"
            />
            <Zap className="w-10 h-10 text-brand-red relative z-10" />
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-1">Resposta Rápida</h3>
              <p className="text-sm text-white/50">Manutenção e suporte técnico prioritário.</p>
            </div>
          </div>

          {/* Item 4 */}
          <div className="bento-item glass rounded-3xl p-8 flex flex-col justify-between group relative overflow-hidden">
            <img 
              src="/fibra-optica..png" 
              className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-700"
              alt="Fibra Óptica"
              referrerPolicy="no-referrer"
            />
            <Network className="w-10 h-10 text-brand-red relative z-10" />
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-1">Fibra Óptica</h3>
              <p className="text-sm text-white/50">Conectividade estável e veloz.</p>
            </div>
          </div>

          {/* Item 5 */}
          <div className="md:col-span-2 bento-item bg-brand-red rounded-3xl p-10 flex flex-col justify-center items-center text-center group cursor-pointer hover:bg-red-700 transition-colors">
            <h3 className="text-3xl font-bold mb-4">Pronto para proteger sua empresa?</h3>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-white text-brand-black px-8 py-3 rounded-full font-bold text-sm">Solicitar Visita Técnica</a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-32 bg-brand-dark/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 reveal">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl mb-6">Soluções <span className="text-brand-red">Completas</span></h2>
              <p className="text-white/50">Da infraestrutura elétrica ao monitoramento avançado por IA. Atendemos todos os pilares da sua segurança.</p>
            </div>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-brand-red font-bold flex items-center gap-2 hover:gap-4 transition-all">
              Ver todos os serviços <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Camera />,
                title: "CFTV Inteligente",
                desc: "Câmeras de alta resolução com reconhecimento facial e análise de comportamento."
              },
              {
                icon: <Lock />,
                title: "Controle de Acesso",
                desc: "Fechaduras eletrônicas, biometria e catracas integradas para gestão de fluxo."
              },
              {
                icon: <Bell />,
                title: "Alarmes e Monitoramento",
                desc: "Sistemas de intrusão com monitoramento 24h e pronto atendimento local."
              },
              {
                icon: <Zap />,
                title: "Elétrica e Cercas",
                desc: "Instalações elétricas industriais e cercas eletrificadas de alta segurança."
              },
              {
                icon: <Network />,
                title: "Redes e Fibra",
                desc: "Estruturação de redes de dados e fibra óptica para máxima performance."
              },
              {
                icon: <Phone />,
                title: "Interfonia IP",
                desc: "Sistemas de comunicação modernos com integração mobile e vídeo."
              }
            ].map((service, idx) => (
              <div key={idx} className="reveal group p-8 rounded-3xl border border-white/5 hover:border-brand-red/30 hover:bg-white/5 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-red transition-all">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-white/50 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="reveal order-2 lg:order-1">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop" 
                className="rounded-3xl w-full aspect-square object-cover"
                alt="AMX TEC Team"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -right-10 glass p-8 rounded-3xl hidden md:block">
                <div className="text-4xl font-display font-bold text-brand-red mb-1">10+ Anos</div>
                <div className="text-sm text-white/60 uppercase tracking-widest">De Experiência no Mercado</div>
              </div>
            </div>
          </div>
          
          <div className="reveal order-1 lg:order-2">
            <span className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 block">Nossa História</span>
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">Compromisso com a sua <span className="text-brand-red">Tranquilidade</span></h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              A AMX TEC nasceu com o propósito de redefinir o padrão de segurança eletrônica. Não apenas instalamos equipamentos; desenhamos estratégias de proteção personalizadas para cada cliente.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-brand-dark/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 reveal">
            <h2 className="text-4xl md:text-6xl mb-6">Quem <span className="text-brand-red">Confia</span> em Nós</h2>
            <p className="text-white/50">Empresas que elevaram seu nível de segurança com a AMX TEC.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Ricardo Santos",
                role: "Diretor de Operações",
                text: "A AMX TEC transformou nossa segurança industrial. O sistema de controle de acesso é impecável."
              },
              {
                name: "Ana Oliveira",
                role: "Gerente de TI",
                text: "A infraestrutura de redes e fibra óptica instalada superou todas as nossas expectativas de performance."
              },
              {
                name: "Marcos Pereira",
                role: "Proprietário de Logística",
                text: "O monitoramento 24h nos dá a paz de espírito necessária para focar no crescimento do negócio."
              }
            ].map((t, i) => (
              <div key={i} className="reveal glass p-10 rounded-3xl relative">
                <div className="text-brand-red text-6xl font-serif absolute top-6 left-6 opacity-20">“</div>
                <p className="text-white/70 mb-8 relative z-10 italic">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-red/20 flex items-center justify-center font-bold text-brand-red">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-bold">{t.name}</div>
                    <div className="text-xs text-white/40 uppercase tracking-widest">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 bg-brand-dark/50 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20 reveal">
            <h2 className="text-4xl md:text-6xl mb-6">Dúvidas <span className="text-brand-red">Frequentes</span></h2>
            <p className="text-white/50">Tudo o que você precisa saber antes de fechar seu projeto.</p>
          </div>
          
          <div className="space-y-4 reveal">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className={`glass rounded-2xl overflow-hidden transition-all duration-300 ${openFaq === idx ? 'border-brand-red/50' : 'border-white/5'}`}
              >
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left"
                >
                  <span className="font-bold text-lg">{faq.q}</span>
                  {openFaq === idx ? <ChevronUp className="text-brand-red" /> : <ChevronDown className="text-white/50" />}
                </button>
                <div 
                  className={`px-8 transition-all duration-300 overflow-hidden ${openFaq === idx ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-white/60">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="reveal">
            <span className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 block">Fale Conosco</span>
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">Vamos construir seu <span className="text-brand-red">Projeto</span></h2>
            <p className="text-white/60 text-lg mb-12 leading-relaxed">
              Preencha o formulário abaixo ou entre em contato diretamente pelo WhatsApp para um atendimento mais rápido.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-red/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-brand-red" />
                </div>
                <div>
                  <div className="text-sm text-white/40 uppercase tracking-widest">WhatsApp / Telefone</div>
                  <div className="font-bold text-lg">(67) 99128-4930</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="reveal glass p-10 md:p-12 rounded-[3rem]">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-white/60 ml-4">Nome</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-brand-red transition-colors" placeholder="Seu nome completo" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white/60 ml-4">Telefone</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-brand-red transition-colors" placeholder="(67) 99999-9999" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-white/60 ml-4">Serviço de Interesse</label>
                <select className="w-full bg-brand-dark border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-brand-red transition-colors appearance-none">
                  <option>Segurança Eletrônica (Câmeras/Alarmes)</option>
                  <option>Redes e Fibra Óptica</option>
                  <option>Controle de Acesso</option>
                  <option>Elétrica e Cercas</option>
                  <option>Outros</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-white/60 ml-4">Mensagem</label>
                <textarea className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-4 text-white focus:outline-none focus:border-brand-red transition-colors h-32 resize-none" placeholder="Conte-nos um pouco sobre o que você precisa..."></textarea>
              </div>
              <button className="w-full bg-brand-red hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto bg-brand-red rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden reveal">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <Shield className="w-[500px] h-[500px] absolute -top-20 -left-20 rotate-12" />
          </div>
          
          <h2 className="text-4xl md:text-7xl font-display font-bold mb-8 relative z-10">
            Sua Segurança Não Pode <br className="hidden md:block" /> Esperar para Amanhã.
          </h2>
          <p className="text-white/80 text-lg md:text-xl mb-12 max-w-2xl mx-auto relative z-10">
            Receba uma consultoria gratuita para o seu projeto de segurança.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-white text-brand-black px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-3"
            >
              <Phone className="w-6 h-6" />
              (67) 99128-4930
            </a>
            <div className="text-white/80 font-medium">Atendimento Personalizado</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-2">
              <div className="flex items-center mb-6">
                <img src="/logo.png" alt="AMX TEC" className="h-20 md:h-24 w-auto object-contain" />
              </div>
              <p className="text-white/40 max-w-sm mb-8">
                Especialistas em soluções de tecnologia e segurança eletrônica para proteção residencial, comercial e industrial.
              </p>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/amxtec_?igsh=cHFocWk0NDZzMDlv" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-colors">
                  <Instagram className="w-5 h-5 text-white" />
                </a>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-colors">
                  <Phone className="w-5 h-5 text-white" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-white/40">Serviços</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li><a href="#" className="hover:text-brand-red transition-colors">Segurança Eletrônica</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Controle de Acesso</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Redes e Fibra</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Elétrica Industrial</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-white/40">Contato</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-brand-red" />
                  (67) 99128-4930
                </li>
                <li>Atendimento em toda região</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6 text-xs text-white/30 uppercase tracking-widest">
            <div>© 2026 AMX TEC. Todos os direitos reservados.</div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Termos</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Social Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        <a 
          href="https://www.instagram.com/amxtec_?igsh=cHFocWk0NDZzMDlv" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform"
        >
          <Instagram className="w-7 h-7" />
        </a>
        <a 
          href={whatsappLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform"
        >
          <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
        </a>
      </div>
    </div>
  );
}
