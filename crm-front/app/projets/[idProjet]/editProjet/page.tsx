'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import { Button } from '@/components/ui/button';

export default function EditProjetPage() {
  const { idProjet } = useParams();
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

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      try {
        const response = await axios.get(`http://localhost:3000/projet/${idProjet}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setFormData(response.data);
      } catch (err) {
        console.error(err);
        setError('Failed to load project data');
      }
    };

    fetchData();
  }, [idProjet]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] || null);
  };

  const handleSubmit = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Token missing');
      return;
    }

    try {
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) => form.append(key, value));
      if (file) form.append('fichier', file);

      await axios.patch(`http://localhost:3000/projet/${idProjet}`, form, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      alert('Project updated!');
      router.push('/projets');
    } catch (err) {
      console.error(err);
      setError('Failed to update project');
    }
  };

  return (
    <div className="max-w-xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">Update Project</h1>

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

      <input type="file" onChange={handleFileChange} className="w-full border p-2 mb-4" />

      <Button onClick={handleSubmit} >
        Update Project
      </Button>
    </div>
  );
}
