import React, { useState } from 'react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { motion, AnimatePresence } from 'framer-motion';

const QUESTIONS = [
  "Je, unahisi maumivu chini ya kitovu?",
  "Je, unaona mabadiliko ya rangi ya uchafu unaotoka ukeni?",
  "Je, unahisi muwasho mkali sehemu za siri?",
  "Je, uchafu unaotoka ukeni una harufu mbaya?",
  "Je, unahisi maumivu wakati wa kukojoa?",
  "Je, mzunguko wako wa hedhi haueleweki?",
  "Je, unahisi maumivu makali wakati wa tendo la ndoa?",
  "Je, unaona vidonda au vipele sehemu za siri?",
  "Je, unahisi homa au uchovu wa mwili usio na sababu?",
  "Je, umekuwa ukipata shida kupata ujauzito?"
];

export const Assessment: React.FC<{ onComplete: (results: { answers: boolean[], risk: string }) => void }> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);

  const handleAnswer = (answer: boolean) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      const yesCount = newAnswers.filter(a => a).length;
      let risk = "Hatari Ndogo";
      if (yesCount >= 7) risk = "Hatari Kubwa";
      else if (yesCount >= 4) risk = "Hatari Ya Kati";
      
      onComplete({ answers: newAnswers, risk });
    }
  };

  const progress = ((currentStep + 1) / QUESTIONS.length) * 100;

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex justify-between text-sm font-medium text-muted-foreground">
          <span>Swali {currentStep + 1} kati ya {QUESTIONS.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-none shadow-2xl bg-white rounded-[2rem] p-4">
            <CardHeader className="pt-8 pb-12">
              <CardTitle className="text-2xl md:text-3xl font-black text-center text-[#222222] leading-tight">
                {QUESTIONS[currentStep]}
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-6 pt-4">
              <Button
                size="lg"
                className="h-24 text-2xl font-black bg-green-500 hover:bg-green-600 text-white rounded-[1.5rem] shadow-lg shadow-green-100 transition-all active:scale-95"
                onClick={() => handleAnswer(true)}
              >
                NDIYO
              </Button>
              <Button
                size="lg"
                className="h-24 text-2xl font-black bg-red-500 hover:bg-red-600 text-white rounded-[1.5rem] shadow-lg shadow-red-100 transition-all active:scale-95"
                onClick={() => handleAnswer(false)}
              >
                HAPANA
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};