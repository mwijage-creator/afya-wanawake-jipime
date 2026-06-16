import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { toast } from 'sonner';

const formSchema = z.object({
  fullName: z.string().min(2, "Tafadhali jina lako kamili"),
  phone: z.string()
    .min(10, "Namba ya simu lazima iwe na tarakimu 10.")
    .max(10, "Namba ya simu isiwe zaidi ya tarakimu 10."),
  email: z.string().email("Barua pepe isiyo sahihi").optional().or(z.literal('')),
  age: z.string().min(1, "Umri unahitajika"),
  region: z.string().min(2, "Mkoa unahitajika"),
  district: z.string().min(2, "Wilaya unahitajika"),
  accepted: z.boolean().refine(val => val === true, "Lazima ukubali kutuma taarifa zako"),
});

type FormData = z.infer<typeof formSchema>;

export const LeadForm: React.FC<{ 
  riskLevel: string; 
  onSuccess: (data: FormData) => void;
}> = ({ riskLevel, onSuccess }) => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, setValue, watch } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      accepted: false
    }
  });

  const accepted = watch("accepted");

  const onSubmit = async (data: FormData) => {
    try {
      onSuccess(data);
    } catch (error) {
      toast.error("Kuna tatizo limetokea. Tafadhali jaribu tena.");
    }
  };

  return (
    <Card className="border-none shadow-2xl bg-white rounded-[2rem] overflow-hidden">
      <CardHeader className="text-center pt-10 pb-6">
        <div className={`inline-block px-4 py-1 rounded-full text-sm font-bold mb-4 ${
          riskLevel === "Hatari Kubwa" ? "bg-red-100 text-red-700" :
          riskLevel === "Hatari Ya Kati" ? "bg-orange-100 text-orange-700" :
          "bg-green-100 text-green-700"
        }`}>
          Matokeo: {riskLevel}
        </div>
        <CardTitle className="text-3xl font-black text-gray-900">Tuma Matokeo Yako</CardTitle>
        <CardDescription className="text-gray-500 font-medium">Jaza fomu hapa chini ili kupata mwongozo zaidi kupitia WhatsApp.</CardDescription>
      </CardHeader>
      <CardContent className="px-8 pb-10">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="font-bold text-gray-700">Jina Kamili</Label>
            <Input id="fullName" {...register("fullName")} placeholder="Mfano: Jane Doe" className="h-14 text-lg rounded-xl border-gray-200" />
            {errors.fullName && <p className="text-red-500 text-xs font-bold">{errors.fullName.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="font-bold text-gray-700">Namba Ya Simu</Label>
            <Input id="phone" {...register("phone")} placeholder="0753334176" className="h-14 text-lg rounded-xl border-gray-200" />
            {errors.phone && <p className="text-red-500 text-xs font-bold">{errors.phone.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="font-bold text-gray-700">Barua Pepe (Hiari)</Label>
              <Input id="email" {...register("email")} placeholder="jane@mfano.com" className="h-14 rounded-xl border-gray-200" />
              {errors.email && <p className="text-red-500 text-xs font-bold">{errors.email.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="age" className="font-bold text-gray-700">Umri</Label>
              <Input id="age" type="number" {...register("age")} placeholder="25" className="h-14 rounded-xl border-gray-200" />
              {errors.age && <p className="text-red-500 text-xs font-bold">{errors.age.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="region" className="font-bold text-gray-700">Mkoa</Label>
              <Input id="region" {...register("region")} placeholder="Dar es Salaam" className="h-14 rounded-xl border-gray-200" />
              {errors.region && <p className="text-red-500 text-xs font-bold">{errors.region.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="district" className="font-bold text-gray-700">Wilaya</Label>
              <Input id="district" {...register("district")} placeholder="Kinondoni" className="h-14 rounded-xl border-gray-200" />
              {errors.district && <p className="text-red-500 text-xs font-bold">{errors.district.message}</p>}
            </div>
          </div>

          <div className="flex items-center space-x-3 pt-2">
            <Checkbox 
              id="accepted" 
              checked={accepted} 
              onCheckedChange={(checked) => setValue("accepted", checked as boolean)}
              className="w-5 h-5 rounded-md border-[#E91E63] text-[#E91E63]"
            />
            <Label htmlFor="accepted" className="text-sm font-medium leading-none cursor-pointer text-gray-600">
              Ninakubali kutuma taarifa zangu kwa AFYAPINK
            </Label>
          </div>
          {errors.accepted && <p className="text-red-500 text-xs font-bold">{errors.accepted.message}</p>}

          <Button 
            type="submit" 
            className="w-full h-16 text-xl font-black bg-[#E91E63] hover:bg-[#D81B60] transition-all transform active:scale-[0.98] shadow-xl shadow-pink-100 rounded-[1rem] mt-4"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Inatuma..." : "TUMA MATOKEO SASA"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};