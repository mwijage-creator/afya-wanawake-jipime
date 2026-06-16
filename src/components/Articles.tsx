import React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Clock, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ARTICLES = [
  {
    id: 'pid',
    title: 'Dalili za PID na Jinsi ya Kujilinda',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/3c5db30a-ee60-4628-b12d-1ba31aed0bbb/trustworthy-african-professional-2159cb54-1781451845771.webp',
    author: 'Dr. Mwijage',
    readTime: 'Dakika 5',
    excerpt: 'PID ni ugonjwa unaoweza kusababisha matatizo makubwa ya uzazi ikiwa hautatibiwa mapema...'
  },
  {
    id: 'uti',
    title: 'Elewa Maambukizi ya UTI kwa Wanawake',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/3c5db30a-ee60-4628-b12d-1ba31aed0bbb/african-female-doctor-0f0fa74c-1781451864334.webp',
    author: 'Dr. Mwijage',
    readTime: 'Dakika 4',
    excerpt: 'UTI ni changamoto ya kawaida, lakini inaweza kuepukika kwa kuzingatia usafi na afya...'
  },
  {
    id: 'bv',
    title: 'Bacterial Vaginosis (BV) ni Nini?',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/3c5db30a-ee60-4628-b12d-1ba31aed0bbb/african-woman-health-education-70850afe-1781451864165.webp',
    author: 'Dr. Mwijage',
    readTime: 'Dakika 6',
    excerpt: 'BV hutokea pale uwiano wa bakteria ukeni unapobadilika. Fahamu dalili na matibabu yake...'
  }
];

export const Articles: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section id="articles" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">Makala Za Afya</h2>
          <p className="text-gray-600">Jifunze kutoka kwa wataalamu wetu kuhusu afya ya uzazi na jinsi ya kujikinga na maradhi.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {ARTICLES.map((article) => (
            <Card key={article.id} className="overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full rounded-[1.5rem] border-none shadow-lg bg-white">
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                />
              </div>
              <CardHeader className="p-6">
                <div className="flex items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                  <span className="flex items-center gap-1"><User size={14} /> {article.author}</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {article.readTime}</span>
                </div>
                <CardTitle className="text-xl font-black text-gray-900 group-hover:text-[#E91E63] transition-colors">
                  {article.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0 flex-grow">
                <p className="text-gray-600 text-sm leading-relaxed">{article.excerpt}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button 
                  variant="outline" 
                  className="w-full border-[#E91E63] text-[#E91E63] hover:bg-[#E91E63] hover:text-white font-bold rounded-xl h-12"
                  onClick={() => navigate(`/makala/${article.id}`)}
                >
                  SOMA ZAIDI
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};