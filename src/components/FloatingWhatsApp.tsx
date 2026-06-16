import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Button } from './ui/button';

export const FloatingWhatsApp: React.FC = () => {
  const handleClick = () => {
    const message = encodeURIComponent("Habari AFYAPINK, nahitaji msaada.");
    window.open(`https://wa.me/255753334176?text=${message}`, '_blank');
  };

  return (
    <Button
      onClick={handleClick}
      className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 shadow-2xl z-50 flex items-center justify-center p-0 transition-transform hover:scale-110 active:scale-95"
    >
      <MessageCircle className="w-10 h-10 text-white" />
    </Button>
  );
};
