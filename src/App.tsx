import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  Users, 
  MessageCircle, 
  BookOpen, 
  ChevronRight, 
  CheckCircle2, 
  Stethoscope, 
  Heart, 
  ArrowRight,
  Menu,
  X,
  Zap,
  Check as LucideCheck,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Toaster } from './components/ui/sonner';
import { Logo } from './components/Logo';
import { Articles } from './components/Articles';
import { Downloads } from './components/Downloads';
import { Assessment } from './components/Assessment';
import { LeadForm } from './components/LeadForm';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './components/ui/accordion';

// Components
const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 22, seconds: 54 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const format = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="flex gap-4 justify-center items-center">
      {[
        { label: 'MASAA', val: timeLeft.hours },
        { label: 'DAKIKA', val: timeLeft.minutes },
        { label: 'SEKUNDE', val: timeLeft.seconds }
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="bg-white text-[#E91E63] text-2xl md:text-4xl font-black w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-xl shadow-lg border-2 border-pink-100">
            {format(item.val)}
          </div>
          <span className="text-[10px] md:text-xs font-bold mt-2 text-white/80">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

const FloatingButton = () => {
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="fixed bottom-6 right-6 z-40 md:bottom-10 md:right-10"
        >
          <Button
            onClick={() => navigate('/self-check')}
            className="bg-[#E91E63] hover:bg-[#D81B60] text-white font-black px-8 h-16 md:h-20 md:px-12 md:text-2xl rounded-full shadow-2xl shadow-pink-300 flex items-center gap-3 border-4 border-white active:scale-95 transition-all"
          >
            Anza Sasa <ArrowRight size={24} />
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Pages
const Home = () => {
  const navigate = useNavigate();
  
  return (
    <div className="flex flex-col min-h-screen">
      <FloatingButton />
      {/* Hero Section */}
      <section id="intro" className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-pink-50 -z-10" />
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-50 -z-10" />
        
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8 text-center md:text-left"
          >
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-gray-900 leading-[1.1]">
              Je, Umechoka Kutafuta Majibu Ya Changamoto Za Afya Ya Uzazi <span className="text-[#E91E63]">Bila Mafanikio?</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl">
              Umetumia muda. Umetumia pesa. Umetumia matumaini. Lakini bado hujapata majibu ya kwanini tatizo linajirudia. 
              <span className="font-bold text-[#E91E63]"> AFYAPINK</span> imeundwa kukusaidia kuelewa chanzo cha tatizo lako.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <motion.div
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Button 
                  size="lg" 
                  className="h-16 px-10 text-xl font-black bg-[#E91E63] hover:bg-[#D81B60] shadow-2xl shadow-pink-200 rounded-2xl w-full sm:w-auto"
                  onClick={() => navigate('/self-check')}
                >
                  Fanya Self-Check Sasa
                </Button>
              </motion.div>
              <Button 
                size="lg" 
                variant="outline"
                className="h-16 px-10 text-xl font-black border-[#E91E63] text-[#E91E63] hover:bg-pink-50 rounded-2xl w-full sm:w-auto"
                onClick={() => window.open('https://wa.me/255753334176', '_blank')}
              >
                Ongea na Mtaalamu
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { icon: <ShieldCheck className="text-green-500" />, text: "Faragha Kamili" },
                { icon: <Users className="text-blue-500" />, text: "42,000+ Wanawake" },
                { icon: <MessageCircle className="text-green-600" />, text: "WhatsApp Support" },
                { icon: <BookOpen className="text-purple-500" />, text: "Elimu Rahisi" }
              ].map((badge, i) => (
                <div key={i} className="flex items-center gap-2 bg-white/60 p-3 rounded-xl border border-white/40 shadow-sm">
                  {badge.icon}
                  <span className="text-sm font-bold text-gray-700">{badge.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/3c5db30a-ee60-4628-b12d-1ba31aed0bbb/confident-african-woman-1-fe6d8645-1781451846022.webp" 
                alt="Happy Woman" 
                className="w-full"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-xl z-20 flex items-center gap-4 border border-pink-50">
              <div className="bg-green-100 p-3 rounded-full">
                <CheckCircle2 className="text-green-600" size={32} />
              </div>
              <div>
                <p className="text-2xl font-black text-gray-900">42k+</p>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Watumiaji Furaha</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="bg-[#E91E63] py-16 text-white">
        <div className="container mx-auto px-4 text-center space-y-10">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight">Ofa ya Uzinduzi Inaendelea!</h2>
            <p className="text-xl text-white/90 font-bold">Jiunge leo kwa gharama ya <span className="line-through opacity-60">Tsh 386,000</span> <span className="text-4xl text-yellow-300 ml-2">Tsh 339,000</span></p>
          </div>
          
          <CountdownTimer />
          
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-xs font-black tracking-widest uppercase pt-8 border-t border-white/20">
            <span className="flex items-center gap-2">🔒 100% Faragha</span>
            <span className="flex items-center gap-2">👩‍⚕️ Ushauri Wa Kitaalamu</span>
            <span className="flex items-center gap-2">🇹🇿 Huduma Kwa Kitanzania</span>
          </div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section id="problems" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900">Je, Unapitia Haya?</h2>
            <p className="text-xl text-gray-500 font-medium">Usijihisi upo peke yako. Maelfu ya wanawake wanapitia changamoto hizi na tumewasaidia kupata suluhisho.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Maumivu ya Chini ya Kitovu (PID)",
              "Uchafu Mweupe Unaotoa Harufu",
              "Muwasho Mkali Sehemu za Siri",
              "Fangasi Zisizoisha",
              "Maumivu Wakati wa Tendo",
              "Hedhi Isiyoeleweka",
              "Maumivu Makali ya Hedhi",
              "Kupoteza Hamu ya Tendo",
              "Kutoa Hewa Ukeni",
              "Uke Kuwa Legelege",
              "Maambukizi ya UTI ya Mara kwa Mara",
              "Mabadiliko ya Rangi ya Uchafu",
              "Kupata Shida Kushika Ujauzito",
              "Vivimbe Kwenye Kizazi (Fibroids)",
              "Hormonal Imbalance",
              "Maumivu ya Mgongo Wakati wa Hedhi",
              "Kujihisi Mchafu Wakati Wote",
              "Kukosa Kujiamini Mbele ya Mwenza",
              "Kutumia Dawa Bila Mafanikio",
              "Hofu ya Kupoteza Uwezo wa Kuzaa"
            ].map((point, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="flex items-start gap-4 p-6 bg-pink-50/50 rounded-2xl border border-pink-100 group transition-all hover:bg-white hover:shadow-xl hover:shadow-pink-100"
              >
                <div className="mt-1 bg-[#E91E63]/10 p-1.5 rounded-full group-hover:bg-[#E91E63] group-hover:text-white transition-colors">
                  <span className="text-lg group-hover:text-white">✔️</span>
                </div>
                <span className="font-bold text-gray-800 leading-tight">{point}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcoming Layout / Education */}
      <section id="welcoming" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-block bg-pink-100 text-[#E91E63] px-4 py-1.5 rounded-full text-sm font-black uppercase tracking-wider">
                Mwanzo Mpya Unaanzia Hapa
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight">
                Afya Yako Ndiyo Hazina Yako <span className="text-[#E91E63]">Kubwa Zaidi.</span>
              </h2>
              <div className="space-y-6">
                {[
                  { title: "Elewa Chanzo", desc: "Acha kubahatisha. Gundua chanzo halisi cha changamoto yako kupitia self-check yetu ya kisayansi." },
                  { title: "Mwongozo Sahihi", desc: "Pata maelekezo ya hatua kwa hatua yanayoendana na hali yako binafsi, siyo ya jumla." },
                  { title: "Ushauri Wa Kibingwa", desc: "Wataalamu wetu wapo tayari kukusikiliza na kukupa mwongozo wa kitaalamu saa 24/7." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 h-fit">
                      <CheckCircle2 className="text-green-500" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-gray-900">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button 
                size="lg"
                className="h-16 px-10 text-xl font-black bg-[#E91E63] hover:bg-[#D81B60] rounded-2xl shadow-xl shadow-pink-100"
                onClick={() => navigate('/self-check')}
              >
                Anza Sasa <ArrowRight className="ml-2" />
              </Button>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-[#E91E63]/5 absolute inset-0 rounded-[4rem] rotate-3 -z-10" />
              <div className="aspect-square bg-[#E91E63]/5 absolute inset-0 rounded-[4rem] -rotate-3 -z-10" />
              <div className="bg-white p-8 rounded-[3rem] shadow-2xl space-y-8 relative">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-full bg-pink-100 flex items-center justify-center">
                    <Stethoscope className="text-[#E91E63]" size={40} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black text-gray-900">Avitus Mwijage</h4>
                    <p className="text-[#E91E63] font-bold">CEO & Afyapink Founder</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl italic text-gray-600 leading-relaxed border-l-4 border-[#E91E63]">
                  "Dhamira yetu ni kuhakikisha kila mwanamke wa Kitanzania anapata elimu sahihi na huduma bora ya afya ya uzazi bila uoga wala aibu. Tunaamini katika kinga na tiba sahihi."
                </div>
                <div className="flex justify-center">
                  <div className="text-center p-4 bg-purple-50 rounded-2xl">
                    <p className="text-3xl font-black text-purple-600">100%</p>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Uaminifu</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Offer Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="bg-gray-900 rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#E91E63]/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />
            
            <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-yellow-400 font-black text-sm uppercase tracking-widest border border-white/10">
                  <Zap size={16} fill="currentColor" /> Limited Time Premium Pack
                </div>
                <h2 className="text-4xl md:text-6xl font-black leading-tight">
                  Pata Huduma Kamili Ya <span className="text-[#E91E63]">Premium VIP</span>
                </h2>
                <div className="space-y-4">
                  {[
                    "Ushauri wa Moja kwa Moja na Daktari (WhatsApp/Call)",
                    "Miongozo 10 ya PDF ya Matibabu ya Asili na Kisasa",
                    "Video 5 za Mazoezi na Lishe kwa Afya ya Uzazi",
                    "Uanachama wa Group la VIP la Wanawake",
                    "Support ya Kipaumbele Saa 24/7 kwa Mwaka Mzima"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="bg-[#E91E63] rounded-full p-1">
                        <LucideCheck size={16} strokeWidth={4} />
                      </div>
                      <span className="text-lg font-bold text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4">
                  <p className="text-gray-400 mb-6 font-bold uppercase tracking-widest">Hii ndiyo ofa pekee utakayohitaji mwaka huu.</p>
                  <Button 
                    size="lg"
                    className="h-16 px-10 text-xl font-black bg-white text-gray-900 hover:bg-gray-100 rounded-2xl shadow-2xl"
                    onClick={() => window.open('https://wa.me/255753334176', '_blank')}
                  >
                    NUNUA PREMIUM SASA
                  </Button>
                </div>
              </div>
              
              <div className="bg-white/5 backdrop-blur-md rounded-[2.5rem] p-8 border border-white/10 shadow-2xl text-center">
                <p className="text-2xl font-bold mb-4">Thamani Halisi:</p>
                <p className="text-5xl font-black text-gray-500 line-through mb-8 opacity-50">Tsh 550,000</p>
                <div className="bg-[#E91E63] p-8 rounded-3xl mb-8 transform -rotate-2">
                  <p className="text-xl font-bold uppercase tracking-widest mb-1">Leo Utalipa:</p>
                  <p className="text-6xl font-black">Tsh 339,000</p>
                </div>
                <p className="text-yellow-400 font-black text-lg animate-pulse">Save Tsh 211,000 + Zawadi za Bure!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Articles />
      <Downloads />

      {/* Expanded Testimonials */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4">Shuhuda Za Kweli</h2>
            <p className="text-xl text-gray-500 font-medium">Sikia kutoka kwa wanawake waliobadilisha maisha yao kupitia AFYAPINK.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Mariam J.", loc: "Dar es Salaam", text: "Nilikuwa na PID kwa miaka miwili. Nilijaribu kila kitu bila mafanikio. Kupitia mwongozo wa AFYAPINK, leo niko salama kabisa na nina amani na mwili wangu." },
              { name: "Fatuma K.", loc: "Arusha", text: "Nilichoka kutumia antibiotics kila mwezi kwa UTI. Programu ya VIP ilinifundisha jinsi ya kuzuia maambukizi haya yasirudi kabisa. Inafanya kazi!" },
              { name: "Loveness M.", loc: "Mwanza", text: "Baada ya kutoa hewa ukeni kwa muda mrefu nilijihisi vibaya mbele ya mume wangu. Mazoezi na miongozo niliyopata hapa yamenirudishia ujasiri wangu." },
              { name: "Sauda A.", loc: "Zanzibar", text: "Ushauri wa Dr. Mwijage ni wa kipekee sana. Anajali na anakuelewa. Hii siyo tu website ya afya, ni kama familia." },
              { name: "Rehema S.", loc: "Dodoma", text: "Nimekuwa nikisumbuliwa na hedhi isiyoeleweka. Baada ya kufuata ratiba ya lishe niliyopewa hapa, mzunguko wangu umerudi kawaida." },
              { name: "Annamary P.", loc: "Mbeya", text: "Nilikuwa nimekata tamaa ya kupata mtoto kwa sababu ya fangasi na PID. Leo hii nina ujauzito wa miezi sita. Asanteni sana AFYAPINK!" }
            ].map((t, i) => (
              <Card key={i} className="border-none shadow-xl shadow-pink-50 rounded-[2rem] p-8 hover:shadow-2xl hover:shadow-pink-100 transition-all border border-pink-50 bg-white">
                <div className="flex gap-1 mb-6 text-yellow-400">
                  {[...Array(5)].map((_, i) => <Zap key={i} size={20} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 text-lg leading-relaxed mb-8 font-medium italic">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#E91E63] flex items-center justify-center text-white font-black text-xl">
                    {t.name[0]}
                  </div>
                  <div>
                    <h5 className="font-black text-gray-900">{t.name}</h5>
                    <p className="text-sm font-bold text-[#E91E63]">{t.loc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl md:text-5xl font-black text-gray-900">Maswali Yanayoulizwa Sana</h2>
              <p className="text-xl text-gray-500 font-medium">Tunajibu kila kitu unachohitaji kufahamu kuhusu huduma zetu.</p>
            </div>
            
            <Accordion type="single" collapsible className="w-full space-y-4">
              {[
                { q: "Je, AFYAPINK ni hospitali?", a: "AFYAPINK ni jukwaa la elimu ya afya na ushauri wa kitaalamu linalolenga kumsaidia mwanamke kuelewa afya yake ya uzazi na kuchukua hatua sahihi." },
                { q: "Je, huduma zenu ni siri?", a: "Ndiyo, 100%. Tunajua unyeti wa masuala ya afya ya uzazi. Taarifa zako zote na mazungumzo yako na wataalamu wetu ni siri kuu." },
                { q: "Nitapataje miongozo yangu baada ya kulipia?", a: "Mara tu baada ya malipo, utapokea link ya kupakua miongozo yako moja kwa moja kupitia WhatsApp au Barua Pepe uliyotumia." },
                { q: "Nipo mkoani, naweza kupata matibabu?", a: "Ndiyo, huduma zetu nyingi ni za kidijitali (elimu na ushauri). Ikiwa utahitaji vipimo zaidi, tutakuelekeza vituo bora vilivyo karibu nawe." },
                { q: "Dawa zenu ni za asili au za hospitali?", a: "Tunatoa miongozo inayohusu vyote: Lishe, Mazoezi, Tiba za Asili zilizothibitishwa, na Tiba za Kisasa kulingana na hali yako." },
                { q: "Je, naweza kuanza matibabu bila kuonana na daktari?", a: "Tunaamini katika ushauri wa kitaalamu kwanza. Miongozo yetu inakupa elimu ya msingi, lakini kwa matatizo sugu, daktari wetu atakupa mwongozo wa hatua kwa hatua." },
                { q: "Miongozo yenu inapatikana kwa lugha gani?", a: "Miongozo yetu yote imeandaliwa kwa lugha rahisi ya Kiswahili ili kuhakikisha kila mwanamke anaelewa kwa usahihi." },
                { q: "Je, kuna malipo ya ziada baada ya kununua VIP Plan?", a: "Hapana, malipo ya VIP Plan yanajumuisha huduma zote zilizotajwa kwa kipindi chote cha mwaka mzima." },
                { q: "Je, huduma zenu zinafaa kwa wanawake wa umri gani?", a: "Huduma zetu ni kwa mwanamke yeyote aliye katika umri wa uzazi, kuanzia vijana hadi wale wanaokaribia ukomo wa hedhi." },
                { q: "Naweza kupata wapi msaada nikikwama wakati wa kutumia website?", a: "Unaweza kubonyeza kitufe cha WhatsApp wakati wowote, na timu yetu ya huduma kwa wateja itakusaidia mara moja." }
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-white px-8 rounded-3xl border-none shadow-sm overflow-hidden">
                  <AccordionTrigger className="text-lg md:text-xl font-black text-gray-900 hover:no-underline hover:text-[#E91E63] py-6 text-left">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 text-lg leading-relaxed pb-8">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-[#E91E63] text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-full flex justify-around items-center">
            {[...Array(10)].map((_, i) => <Heart key={i} size={100} strokeWidth={1} />)}
          </div>
        </div>
        
        <div className="container mx-auto px-4 text-center space-y-10 relative z-10">
          <h2 className="text-4xl md:text-7xl font-black tracking-tight">Anza Safari Yako Leo!</h2>
          <p className="text-xl md:text-2xl font-bold text-white/90 max-w-2xl mx-auto italic">
            "Afya ya mwanamke ni msingi wa jamii nzima. Usikubali kuishi kwa maumivu wakati suluhisho lipo."
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
            <Button 
              size="lg" 
              className="h-20 px-12 text-2xl font-black bg-white text-[#E91E63] hover:bg-gray-100 rounded-3xl shadow-2xl"
              onClick={() => navigate('/self-check')}
            >
              FANYA SELF-CHECK BURE
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="h-20 px-12 text-2xl font-black border-2 border-white text-white hover:bg-white/10 rounded-3xl"
              onClick={() => window.open('https://wa.me/255753334176', '_blank')}
            >
              ONGEA NA DAKTARI
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-20 border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <Logo className="brightness-0 invert" />
              <p className="text-sm leading-relaxed">
                Tanzania's #1 Platform kwa afya ya uzazi kwa mwanamke. Elimu sahihi, miongozo ya uhakika, na ushauri wa kitaalamu.
              </p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-[#E91E63] transition-colors"><Instagram size={24} /></a>
                <a href="#" className="hover:text-[#E91E63] transition-colors"><Facebook size={24} /></a>
                <a href="#" className="hover:text-[#E91E63] transition-colors"><Twitter size={24} /></a>
              </div>
            </div>
            
            <div>
              <h6 className="text-white font-black uppercase tracking-widest text-sm mb-6">Kurasa</h6>
              <ul className="space-y-4 font-bold">
                <li><a href="#intro" className="hover:text-white transition-colors">Nyumbani</a></li>
                <li><a href="#problems" className="hover:text-white transition-colors">Changamoto</a></li>
                <li><a href="#articles" className="hover:text-white transition-colors">Makala</a></li>
                <li><a href="#downloads" className="hover:text-white transition-colors">Miongozo</a></li>
              </ul>
            </div>
            
            <div>
              <h6 className="text-white font-black uppercase tracking-widest text-sm mb-6">Huduma</h6>
              <ul className="space-y-4 font-bold">
                <li><a href="#" className="hover:text-white transition-colors">Self-Check Online</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Premium VIP Plan</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Ushauri Binafsi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Video Tutorials</a></li>
              </ul>
            </div>
            
            <div>
              <h6 className="text-white font-black uppercase tracking-widest text-sm mb-6">Wasiliana Nasi</h6>
              <ul className="space-y-4 font-bold">
                <li className="flex items-center gap-2"><MessageCircle size={18} /> +255 753 334 176</li>
                <li className="flex items-center gap-2">📍 Dar es Salaam, Tanzania</li>
                <li className="flex items-center gap-2">🕒 Saa 24/7 WhatsApp Support</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 text-center text-xs font-bold tracking-widest uppercase opacity-50">
            &copy; {new Date().getFullYear()} AFYAPINK. Haki zote zimehifadhiwa.
          </div>
        </div>
      </footer>
    </div>
  );
};

const SelfCheck = () => {
  const [step, setStep] = useState<'assessment' | 'form' | 'success'>('assessment');
  const [riskLevel, setRiskLevel] = useState('');
  const navigate = useNavigate();

  const handleAssessmentComplete = (results: { answers: boolean[], risk: string }) => {
    setRiskLevel(results.risk);
    setStep('form');
  };

  const handleFormSuccess = (data: any) => {
    setStep('success');
    // Prepare WhatsApp message
    const text = `Habari AFYAPINK, nimefanya Self-Check na matokeo yangu ni: ${riskLevel}. Jina langu ni ${data.fullName}, nipo ${data.district}, ${data.region}. Naomba mwongozo zaidi.`;
    const encodedText = encodeURIComponent(text);
    setTimeout(() => {
      window.open(`https://wa.me/255753334176?text=${encodedText}`, '_blank');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-pink-50 py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="mb-12 flex justify-between items-center">
          <Logo onClick={() => navigate('/')} className="cursor-pointer" />
          <Button variant="ghost" className="font-bold text-gray-500" onClick={() => navigate('/')}>
            Rudi Nyumbani
          </Button>
        </div>

        <AnimatePresence mode="wait">
          {step === 'assessment' && (
            <motion.div
              key="assessment"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="mb-8 text-center space-y-2">
                <h1 className="text-3xl font-black text-gray-900">Self-Check Ya Afya</h1>
                <p className="text-gray-500 font-medium italic">Jibu maswali haya kwa ukweli ili kupata picha halisi ya hali yako.</p>
              </div>
              <Assessment onComplete={handleAssessmentComplete} />
            </motion.div>
          )}

          {step === 'form' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <LeadForm riskLevel={riskLevel} onSuccess={handleFormSuccess} />
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center bg-white p-12 rounded-[3rem] shadow-2xl border-none"
            >
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                <CheckCircle2 className="text-green-500" size={56} />
              </div>
              <h2 className="text-4xl font-black text-gray-900 mb-4">Hongera! Taarifa Zimetumwa.</h2>
              <p className="text-xl text-gray-600 mb-8 font-medium">Tunakupeleka WhatsApp sasa hivi ili kuendelea na ushauri na kupata miongozo yako.</p>
              <div className="bg-pink-50 p-6 rounded-2xl mb-8">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Matokeo Yako:</p>
                <p className="text-3xl font-black text-[#E91E63]">{riskLevel}</p>
              </div>
              <Button 
                size="lg" 
                className="bg-[#E91E63] hover:bg-[#D81B60] font-black h-16 px-10 rounded-2xl w-full"
                onClick={() => navigate('/')}
              >
                RUDI NYUMBANI
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setSetScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setSetScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-xl shadow-lg py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Logo onClick={() => navigate('/')} className="cursor-pointer" />
        
        <div className="hidden md:flex items-center gap-10">
          <a href="#intro" className="text-sm font-black uppercase tracking-widest text-gray-900 hover:text-[#E91E63] transition-colors">Nyumbani</a>
          <a href="#problems" className="text-sm font-black uppercase tracking-widest text-gray-900 hover:text-[#E91E63] transition-colors">Changamoto</a>
          <a href="#articles" className="text-sm font-black uppercase tracking-widest text-gray-900 hover:text-[#E91E63] transition-colors">Makala</a>
          <a href="#faq" className="text-sm font-black uppercase tracking-widest text-gray-900 hover:text-[#E91E63] transition-colors">FAQ</a>
          <Button 
            className="bg-[#E91E63] hover:bg-[#D81B60] font-black rounded-xl px-8 h-12 shadow-lg shadow-pink-100"
            onClick={() => navigate('/self-check')}
          >
            FREE SELF-CHECK
          </Button>
        </div>

        <button className="md:hidden text-gray-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-8 flex flex-col gap-6">
              <a href="#intro" onClick={() => setIsOpen(false)} className="text-xl font-black text-gray-900">Nyumbani</a>
              <a href="#problems" onClick={() => setIsOpen(false)} className="text-xl font-black text-gray-900">Changamoto</a>
              <a href="#articles" onClick={() => setIsOpen(false)} className="text-xl font-black text-gray-900">Makala</a>
              <a href="#faq" onClick={() => setIsOpen(false)} className="text-xl font-black text-gray-900">FAQ</a>
              <Button 
                className="bg-[#E91E63] hover:bg-[#D81B60] font-black h-16 text-xl rounded-2xl mt-4 shadow-xl shadow-pink-100"
                onClick={() => { setIsOpen(false); navigate('/self-check'); }}
              >
                FREE SELF-CHECK
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<><Navbar /><Home /></>} />
        <Route path="/self-check" element={<SelfCheck />} />
      </Routes>
      <Toaster position="top-center" richColors expand closeButton />
    </BrowserRouter>
  );
}

export default App;