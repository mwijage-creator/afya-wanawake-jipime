import React, { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { Download, Users } from 'lucide-react';

interface Lead {
  fullName: string;
  phone: string;
  email?: string;
  age: string;
  region: string;
  district: string;
  riskLevel: string;
  date: string;
}

export const AdminLeads: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    const storedLeads = JSON.parse(localStorage.getItem('afyapink_leads') || '[]');
    setLeads(storedLeads);
  }, []);

  const exportCSV = () => {
    if (leads.length === 0) return;
    
    const headers = ["Jina", "Simu", "Email", "Umri", "Mkoa", "Wilaya", "Hatari", "Tarehe"];
    const rows = leads.map(l => [
      l.fullName,
      l.phone,
      l.email || '',
      l.age,
      l.region,
      l.district,
      l.riskLevel,
      l.date
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers, ...rows].map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `afyapink_leads_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg border border-gray-100">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-[#E91E63] p-2 rounded-lg">
            <Users className="text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Dashibodi ya Admin</h2>
            <p className="text-muted-foreground">Orodha ya wanawake waliopata huduma ({leads.length})</p>
          </div>
        </div>
        <Button onClick={exportCSV} className="bg-green-600 hover:bg-green-700 font-bold" disabled={leads.length === 0}>
          <Download className="mr-2 h-4 w-4" /> Pakua CSV
        </Button>
      </div>

      <div className="overflow-x-auto border rounded-lg">
        <Table>
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead>Jina</TableHead>
              <TableHead>Simu</TableHead>
              <TableHead>Mkoa/Wilaya</TableHead>
              <TableHead>Umri</TableHead>
              <TableHead>Hatari</TableHead>
              <TableHead>Tarehe</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads.length > 0 ? (
              leads.map((lead, idx) => (
                <TableRow key={idx}>
                  <TableCell className="font-medium">{lead.fullName}</TableCell>
                  <TableCell>{lead.phone}</TableCell>
                  <TableCell>{lead.region}, {lead.district}</TableCell>
                  <TableCell>{lead.age}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      lead.riskLevel === "Hatari Kubwa" ? "bg-red-100 text-red-700" :
                      lead.riskLevel === "Hatari Ya Kati" ? "bg-orange-100 text-orange-700" :
                      "bg-green-100 text-green-700"
                    }`}>
                      {lead.riskLevel}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{lead.date}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                  Bado hakuna taarifa zozote.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
