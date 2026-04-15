/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, Pause, RotateCcw, ChevronLeft, Wind, Brain, 
  Activity, CheckCircle2, Info, Star, Quote, 
  ArrowRight, Sparkles, Timer, Zap
} from 'lucide-react';

type RoutineType = 'box' | '478' | 'coherent';

interface Routine {
  id: RoutineType;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  whyItWorks: string;
  example: string;
  steps: { label: string; duration: number; type: 'inhale' | 'hold' | 'exhale'; tip?: string }[];
  cycles: number;
  benefits: string[];
  color: string;
}

const ROUTINES: Record<RoutineType, Routine> = {
  box: {
    id: 'box',
    title: 'Reinicio Estratégico',
    subtitle: 'Respiración en Caja (4-4-4-4)',
    description: 'Controla la ansiedad y resetea tu sistema nervioso en segundos.',
    longDescription: 'Utilizada por los Navy SEALs y atletas olímpicos, esta técnica es la herramienta definitiva para recuperar el control cuando la presión es máxima. Crea un equilibrio perfecto entre el sistema simpático y parasimpático.',
    whyItWorks: 'Al igualar la duración de cada fase, envías una señal clara al cerebro de que estás a salvo y en control. Esto reduce instantáneamente la producción de cortisol.',
    example: 'Úsalo en el vestuario antes de salir a competir o tras un error crítico para no perder el enfoque.',
    steps: [
      { label: 'Inhala', duration: 4, type: 'inhale', tip: 'Por la nariz, expandiendo el abdomen.' },
      { label: 'Retén', duration: 4, type: 'hold', tip: 'Mantén el aire sin tensar el cuello.' },
      { label: 'Exhala', duration: 4, type: 'exhale', tip: 'Suavemente por la boca, vaciando todo.' },
      { label: 'Vacío', duration: 4, type: 'hold', tip: 'Siente la calma en la pausa final.' },
    ],
    cycles: 8,
    benefits: [
      'Claridad Mental',
      'Control de Pánico',
      'Enfoque Inmediato'
    ],
    color: '#4C1D95' // Purple
  },
  '478': {
    id: '478',
    title: 'Impulso de Flujo',
    subtitle: 'Método 4-7-8 (Relajación Profunda)',
    description: 'Oxigenación celular máxima para entrar en "la zona".',
    longDescription: 'Este método actúa como un tranquilizante natural. Al retener el aire 7 segundos, permites que el oxígeno sature tu sangre, mientras que la exhalación larga elimina el exceso de CO2, reduciendo la fatiga muscular.',
    whyItWorks: 'La retención prolongada aumenta la tolerancia al CO2, lo cual es vital para deportistas de resistencia. La exhalación de 8 segundos activa el sistema de "descanso y digestión".',
    example: 'Ideal para la noche anterior a una competencia o durante el medio tiempo para recuperar energía.',
    steps: [
      { label: 'Inhala', duration: 4, type: 'inhale', tip: 'Silenciosamente por la nariz.' },
      { label: 'Retén', duration: 7, type: 'hold', tip: 'Deja que el oxígeno nutra tus músculos.' },
      { label: 'Exhala', duration: 8, type: 'exhale', tip: 'Haz un sonido "Fuuu" constante.' },
    ],
    cycles: 4,
    benefits: [
      'Recuperación Física',
      'Mejor Sueño',
      'Tolerancia al CO2'
    ],
    color: '#D4AF37' // Gold
  },
  coherent: {
    id: 'coherent',
    title: 'Sincronía de Élite',
    subtitle: 'Respiración Coherente (5-5)',
    description: 'Optimiza tu Variabilidad de Frecuencia Cardíaca (HRV).',
    longDescription: 'La respiración coherente busca el ritmo natural del corazón. Al respirar 6 veces por minuto (5s inhalar, 5s exhalar), el corazón y los pulmones entran en una resonancia perfecta, optimizando el rendimiento cardiovascular.',
    whyItWorks: 'Crea un estado de "coherencia cardíaca" donde el corazón late de forma rítmica y eficiente, mejorando la toma de decisiones bajo fatiga extrema.',
    example: 'Practícalo diariamente durante 10 minutos para mejorar tu resistencia base y tu calma general.',
    steps: [
      { label: 'Inhala', duration: 5, type: 'inhale', tip: 'Flujo constante y suave.' },
      { label: 'Exhala', duration: 5, type: 'exhale', tip: 'Sin pausas, como una ola.' },
    ],
    cycles: 12,
    benefits: [
      'Resistencia Cardiovascular',
      'Equilibrio Emocional',
      'Optimización de HRV'
    ],
    color: '#FFFFFF' // White
  }
};

const TESTIMONIALS = [
  { name: "Alex D.", role: "Triatleta", text: "Reduje 90 segundos de mi mejor tiempo en los 10K simplemente al entrar en un estado mental más tranquilo." },
  { name: "Mariela G.", role: "Campeona de Judo", text: "Estas técnicas me ayudaron a controlar la ansiedad y mantenerme enfocada durante combates de alta presión." }
];

export default function App() {
  const [selectedRoutine, setSelectedRoutine] = useState<RoutineType | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [currentCycle, setCurrentCycle] = useState(1);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  const routine = selectedRoutine ? ROUTINES[selectedRoutine] : null;

  const resetTimer = useCallback(() => {
    setIsActive(false);
    setCurrentStepIndex(0);
    setCurrentCycle(1);
    setIsFinished(false);
    if (routine) {
      setTimeLeft(routine.steps[0].duration);
    }
  }, [routine]);

  useEffect(() => {
    if (routine && !isActive && !isFinished) {
      setTimeLeft(routine.steps[currentStepIndex].duration);
    }
  }, [routine, currentStepIndex, isActive, isFinished]);

  useEffect(() => {
    let interval: any;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      if (routine && currentStepIndex < routine.steps.length - 1) {
        const nextIndex = currentStepIndex + 1;
        setCurrentStepIndex(nextIndex);
        setTimeLeft(routine.steps[nextIndex].duration);
      } else if (routine) {
        if (currentCycle < routine.cycles) {
          setCurrentCycle((prev) => prev + 1);
          setCurrentStepIndex(0);
          setTimeLeft(routine.steps[0].duration);
        } else {
          setIsActive(false);
          setIsFinished(true);
        }
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, currentStepIndex, currentCycle, routine]);

  const toggleTimer = () => setIsActive(!isActive);

  const handleBack = () => {
    setSelectedRoutine(null);
    setShowIntro(true);
    resetTimer();
  };

  const startRoutine = () => {
    setShowIntro(false);
    resetTimer();
  };

  const getRoutineDuration = (key: RoutineType) => {
    const r = ROUTINES[key];
    const cycleTime = r.steps.reduce((acc, s) => acc + s.duration, 0);
    const totalSeconds = cycleTime * r.cycles;
    const minutes = Math.floor(totalSeconds / 60);
    return `${minutes} MIN`;
  };

  if (!selectedRoutine) {
    return (
      <div className="min-h-screen bg-brand-black text-brand-white font-sans p-6 md:p-12 flex flex-col">
        <header className="mb-16 relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute -top-10 -left-10 w-40 h-40 bg-brand-purple/20 blur-3xl rounded-full"
          />
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-serif italic font-black uppercase tracking-tighter leading-none mb-4"
          >
            Respiración <br />
            <span className="gold-gradient-text">Suprema</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 0.2 }}
            className="text-xs uppercase tracking-[0.3em] font-bold opacity-70 flex items-center gap-2"
          >
            <Sparkles size={14} className="text-brand-gold" /> 
            Calma la Mente • Afina el Cuerpo
          </motion.p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-grow">
          {(Object.keys(ROUTINES) as RoutineType[]).map((key, idx) => (
            <motion.button
              key={key}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * (idx + 1) }}
              onClick={() => setSelectedRoutine(key)}
              className="group relative bg-[#0A0A0A] border border-white/5 p-10 text-left hover:border-brand-gold/30 transition-all duration-500 overflow-hidden rounded-2xl purple-glow flex flex-col justify-between"
            >
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-4 rounded-xl ${
                    key === 'box' ? 'bg-brand-purple/20 text-brand-purple' : 
                    key === '478' ? 'bg-brand-gold/20 text-brand-gold' : 
                    'bg-white/10 text-white'
                  }`}>
                    {key === 'box' ? <Brain size={32} /> : key === '478' ? <Zap size={32} /> : <Activity size={32} />}
                  </div>
                  <span className="text-[10px] font-mono opacity-30 group-hover:opacity-100 transition-opacity uppercase tracking-widest">
                    {ROUTINES[key].cycles} CICLOS • {getRoutineDuration(key)}
                  </span>
                </div>
                <h2 className="text-3xl font-bold uppercase mb-3 group-hover:text-brand-gold transition-colors leading-tight">{ROUTINES[key].title}</h2>
                <p className="text-xs opacity-50 group-hover:opacity-80 mb-8 leading-relaxed">{ROUTINES[key].description}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {ROUTINES[key].benefits.map((b) => (
                    <span key={b} className="text-[8px] uppercase tracking-widest font-bold border border-white/10 px-3 py-1.5 rounded-full opacity-40 group-hover:opacity-100 group-hover:border-brand-gold/30 transition-all">
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-gold opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
                Comenzar Práctica <ArrowRight size={14} />
              </div>
              
              {/* Decorative background number */}
              <div className="absolute -bottom-10 -right-10 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity">
                <span className="text-[12rem] font-serif italic font-black">0{idx + 1}</span>
              </div>
            </motion.button>
          ))}
        </main>

        <section className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
          {TESTIMONIALS.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="relative p-8 border-l-2 border-brand-gold/20"
            >
              <Quote size={24} className="text-brand-gold absolute -top-3 -left-3 bg-brand-black" />
              <p className="text-sm italic opacity-60 leading-relaxed mb-4">"{t.text}"</p>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold">{t.name} — {t.role}</p>
            </motion.div>
          ))}
        </section>

        <footer className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-[0.4em] opacity-30 font-black">RAABTA-ATRA</p>
              <p className="text-[8px] opacity-20">ELITE PERFORMANCE BREATHING</p>
            </div>
          </div>
          <div className="flex gap-8 opacity-30 text-[10px] uppercase tracking-widest font-bold">
            <span>Disciplina</span>
            <span>Enfoque</span>
            <span>Victoria</span>
          </div>
        </footer>
      </div>
    );
  }

  if (showIntro) {
    return (
      <div className="min-h-screen bg-brand-black text-brand-white font-sans p-6 flex flex-col items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full bg-[#0A0A0A] border border-white/5 rounded-3xl p-8 md:p-12 purple-glow"
        >
          <button onClick={handleBack} className="mb-8 flex items-center gap-2 text-[10px] uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity">
            <ChevronLeft size={14} /> Volver al menú
          </button>
          
          <div className="mb-10">
            <h2 className="text-4xl font-serif italic font-black mb-2 gold-gradient-text">{routine!.title}</h2>
            <p className="text-xs uppercase tracking-widest opacity-50 font-bold mb-6">{routine!.subtitle}</p>
            <p className="text-sm opacity-70 leading-relaxed mb-8">{routine!.longDescription}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-brand-purple/10 border-l-2 border-brand-purple p-6 rounded-r-xl">
                <h3 className="text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                  <Brain size={14} className="text-brand-purple" /> ¿Por qué funciona?
                </h3>
                <p className="text-[11px] opacity-80 leading-relaxed">{routine!.whyItWorks}</p>
              </div>
              <div className="bg-brand-gold/10 border-l-2 border-brand-gold p-6 rounded-r-xl">
                <h3 className="text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                  <Star size={14} className="text-brand-gold" /> Ejemplo Práctico
                </h3>
                <p className="text-[11px] opacity-80 leading-relaxed">{routine!.example}</p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl mb-8">
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                <Info size={14} className="text-brand-gold" /> Guía de Preparación
              </h3>
              <ul className="text-xs space-y-3 opacity-80">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-brand-gold/20 text-brand-gold flex items-center justify-center text-[10px] flex-shrink-0">1</span>
                  <span>Busca una postura cómoda: espalda recta, hombros relajados y pies apoyados.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-brand-gold/20 text-brand-gold flex items-center justify-center text-[10px] flex-shrink-0">2</span>
                  <span>Cierra los ojos o mantén una mirada suave hacia abajo para evitar distracciones.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-brand-gold/20 text-brand-gold flex items-center justify-center text-[10px] flex-shrink-0">3</span>
                  <span>Inhala siempre por la nariz para filtrar y calentar el aire.</span>
                </li>
              </ul>
            </div>
          </div>

          <button 
            onClick={startRoutine}
            className="w-full bg-brand-white text-brand-black py-5 rounded-xl font-black uppercase tracking-[0.2em] hover:bg-brand-gold transition-all flex items-center justify-center gap-3 group"
          >
            Iniciar Sesión <Play size={18} className="group-hover:scale-110 transition-transform" />
          </button>
        </motion.div>
      </div>
    );
  }

  const currentStep = routine!.steps[currentStepIndex];
  const progress = (timeLeft / currentStep.duration) * 100;

  return (
    <div className="min-h-screen bg-brand-black text-brand-white font-sans flex flex-col">
      <nav className="p-6 flex justify-between items-center border-b border-white/5">
        <button 
          onClick={() => setShowIntro(true)}
          className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-black hover:text-brand-gold transition-colors"
        >
          <ChevronLeft size={14} /> Instrucciones
        </button>
        <div className="text-center">
          <p className="text-[9px] uppercase tracking-[0.3em] text-brand-gold font-black mb-1">CICLO {currentCycle} / {routine!.cycles}</p>
          <div className="flex gap-1 justify-center">
            {Array.from({ length: routine!.cycles }).map((_, i) => (
              <div key={i} className={`h-1 w-4 rounded-full ${i + 1 <= currentCycle ? 'bg-brand-gold' : 'bg-white/10'}`} />
            ))}
          </div>
        </div>
        <div className="w-20" /> {/* Spacer */}
      </nav>

      <main className="flex-grow flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Immersive Background Animation */}
        <AnimatePresence mode="wait">
          {isActive && (
            <motion.div
              key={currentStep.type}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ 
                scale: currentStep.type === 'inhale' ? 2 : currentStep.type === 'exhale' ? 0.5 : 1.5,
                opacity: 0.1
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: currentStep.duration, ease: "easeInOut" }}
              className={`absolute w-[100vw] h-[100vw] rounded-full blur-[120px] ${
                currentStep.type === 'inhale' ? 'bg-brand-purple' : 
                currentStep.type === 'hold' ? 'bg-brand-gold' : 'bg-brand-white'
              }`}
            />
          )}
        </AnimatePresence>

        <div className="relative z-10 flex flex-col items-center w-full max-w-md">
          <AnimatePresence mode="wait">
            {isFinished ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center bg-[#0A0A0A] p-12 rounded-3xl border border-brand-gold/20 purple-glow"
              >
                <div className="w-24 h-24 bg-brand-gold/20 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 size={48} className="text-brand-gold" />
                </div>
                <h2 className="text-4xl font-serif italic font-black mb-4 gold-gradient-text">Sesión Completa</h2>
                <p className="text-sm opacity-60 mb-10 leading-relaxed">
                  {selectedRoutine === 'box' 
                    ? "Finaliza con 3 respiraciones profundas y reconfortantes. Estás listo para el máximo rendimiento."
                    : "Visualiza el éxito. Tu cuerpo y mente están ahora en perfecta sincronía."}
                </p>
                <div className="flex flex-col gap-4">
                  <button 
                    onClick={resetTimer}
                    className="w-full bg-brand-white text-brand-black py-4 rounded-xl font-black uppercase tracking-widest hover:bg-brand-gold transition-all"
                  >
                    Repetir Rutina
                  </button>
                  <button 
                    onClick={handleBack}
                    className="w-full border border-white/10 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-white/5 transition-all text-[10px]"
                  >
                    Volver al Inicio
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center w-full">
                <motion.div 
                  key={currentStep.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="text-center mb-16"
                >
                  <h2 className="text-7xl md:text-8xl font-serif italic font-black uppercase tracking-tighter mb-4 gold-gradient-text">
                    {isActive ? currentStep.label : '¿Listo?'}
                  </h2>
                  <div className="h-12">
                    <AnimatePresence mode="wait">
                      <motion.p 
                        key={currentStep.tip}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.8 }}
                        className="text-xs uppercase tracking-[0.2em] font-bold text-brand-gold"
                      >
                        {isActive ? `TIP PRO: ${currentStep.tip}` : 'Encuentra tu centro'}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </motion.div>

                {/* Visual Timer Ring - High Precision */}
                <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center mb-16">
                  <svg className="absolute inset-0 w-full h-full -rotate-90">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="45%"
                      className="stroke-white/5 fill-none"
                      strokeWidth="1"
                    />
                    {isActive && (
                      <motion.circle
                        cx="50%"
                        cy="50%"
                        r="45%"
                        className={`fill-none transition-colors duration-700 ${
                          currentStep.type === 'inhale' ? 'stroke-brand-purple' : 
                          currentStep.type === 'hold' ? 'stroke-brand-gold' : 'stroke-brand-white'
                        }`}
                        strokeWidth="4"
                        strokeDasharray="100 100"
                        animate={{ strokeDashoffset: 100 - progress }}
                        transition={{ duration: 1, ease: "linear" }}
                        pathLength="100"
                        strokeLinecap="round"
                      />
                    )}
                  </svg>
                  
                  <div className="text-center z-20">
                    <div className="text-6xl font-mono font-black mb-2">
                      {isActive ? timeLeft : <Timer size={60} className="opacity-10" />}
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.4em] opacity-30 font-black">SEGUNDOS</p>
                  </div>

                  {/* Breathing Pulse Circle */}
                  <motion.div 
                    animate={{ 
                      scale: isActive ? (currentStep.type === 'inhale' ? 1.2 : currentStep.type === 'exhale' ? 0.8 : 1) : 1,
                      opacity: isActive ? 1 : 0.2
                    }}
                    transition={{ duration: currentStep.duration, ease: "easeInOut" }}
                    className={`absolute w-48 h-48 rounded-full border border-white/10 ${isActive ? 'purple-glow' : ''}`}
                  />
                </div>

                <div className="flex gap-6">
                  <button 
                    onClick={toggleTimer}
                    className="w-20 h-20 rounded-2xl bg-brand-white text-brand-black flex items-center justify-center hover:bg-brand-gold transition-all shadow-xl"
                  >
                    {isActive ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
                  </button>
                  <button 
                    onClick={resetTimer}
                    className="w-20 h-20 rounded-2xl border border-white/10 flex items-center justify-center hover:bg-white/5 transition-all"
                  >
                    <RotateCcw size={24} />
                  </button>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <section className="p-8 bg-[#0A0A0A] border-t border-white/5">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex gap-12">
            <div className="text-center">
              <p className="text-[9px] uppercase tracking-widest opacity-40 font-black mb-2">Estado</p>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-white/20'}`} />
                <span className="text-[10px] font-bold uppercase tracking-widest">{isActive ? 'Activo' : 'En Espera'}</span>
              </div>
            </div>
            <div className="text-center">
              <p className="text-[9px] uppercase tracking-widest opacity-40 font-black mb-2">Técnica</p>
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">{routine!.subtitle}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 bg-white/5 px-6 py-3 rounded-full border border-white/5">
            <Quote size={14} className="text-brand-gold" />
            <p className="text-[10px] italic opacity-60">"Hablar de ello me salvó la vida. Está bien no estar bien." — Michael Phelps</p>
          </div>
        </div>
      </section>
    </div>
  );
}
