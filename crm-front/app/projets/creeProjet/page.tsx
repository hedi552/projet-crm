'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { Button } from '@/components/ui/button';

export default function CreateProjectPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    NomProjet: '',
    Description: '',
    Superviseur: '',
    Employee: '',
    Datedebut: '',
    Datefin: '',
    Status: 'TO DO',
  });

  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] || null);
  };

  const handleSubmit = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('No token found. Please log in.');
      return;
    }

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => data.append(key, value));
      if (file) {
      data.append('fichier', file);
      data.append('fichier_type', file.type);  // add MIME type
      data.append('fichier_nom', file.name);   // add original filename
    }



      await axios.post('http://localhost:3000/projet', data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert('Project created successfully!');
      router.push('/projets');
    } catch (err) {
      console.error(err);
      setError('Failed to create project');
    }
  };

  return (
    <div className="max-w-xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">Create New Project</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <input name="NomProjet" placeholder="Project Name" value={formData.NomProjet} onChange={handleChange} className="w-full border p-2 mb-4" />
      <textarea name="Description" placeholder="Description" value={formData.Description} onChange={handleChange} className="w-full border p-2 mb-4" />
      <input name="Superviseur" placeholder="Superviseur Username" value={formData.Superviseur} onChange={handleChange} className="w-full border p-2 mb-4" />
      <input name="Employee" placeholder="Employee Username" value={formData.Employee} onChange={handleChange} className="w-full border p-2 mb-4" />
      <input name="Datedebut" type="date" value={formData.Datedebut} onChange={handleChange} className="w-full border p-2 mb-4" />
      <input name="Datefin" type="date" value={formData.Datefin} onChange={handleChange} className="w-full border p-2 mb-4" />
      <select name="Status" value={formData.Status} onChange={handleChange} className="w-full border p-2 mb-4">
        <option value="TO DO">TO DO</option>
        <option value="IN PROGRESS">IN PROGRESS</option>
        <option value="DONE">DONE</option>
      </select>

      <input type="file" accept=".pdf,.doc,.docx,.png,.jpg" onChange={handleFileChange} className="w-full border p-2 mb-4" />

      <Button onClick={handleSubmit} className="mt-4">
        Cree Projet
      </Button>
    </div>
  );
}
