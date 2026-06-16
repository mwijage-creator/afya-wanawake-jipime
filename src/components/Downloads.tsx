import React from 'react';
import { FileDown } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

const DOWNLOADS = [
  { title: "Mwongozo Wa PID", file: "pid-guide.pdf" },
  { title: "Mwongozo Wa UTI", file: "uti-guide.pdf" },
  { title: "Mwongozo Wa BV", file: "bv-guide.pdf" },
  { title: "Mwongozo Wa Fangasi", file: "fangasi-guide.pdf" },
  { title: "Mwongozo Wa Harufu", file: "harufu-guide.pdf" },
  { title: "Mwongozo Wa Uzazi", file: "uzazi-guide.pdf" },
  { title: "Mwongozo Wa Hedhi", file: "hedhi-guide.pdf" },
];

export const Downloads: React.FC = () => {
  const handleDownload = (filename: string) => {
    const blob = new Blob(["Mock PDF Content for " + filename], { type: "application/pdf" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  return (
    <section id="downloads" className="py-20 bg-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-purple-900 mb-4">Maktaba Ya Miongozo</h2>
          <p className="text-purple-700">Pakua miongozo yetu ya bure ya PDF kwa elimu zaidi ya kina.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOWNLOADS.map((item, idx) => (
            <Card key={idx} className="border-none shadow-md hover:shadow-lg transition-all rounded-2xl overflow-hidden bg-white">
              <CardContent className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-[#8E44AD] p-3 rounded-xl shadow-inner">
                    <FileDown className="text-white" size={24} />
                  </div>
                  <span className="font-bold text-purple-900">{item.title}</span>
                </div>
                <Button 
                  size="sm" 
                  className="bg-[#8E44AD] hover:bg-[#703688] text-white font-black rounded-lg px-4"
                  onClick={() => handleDownload(item.file)}
                >
                  PAKUA
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};