'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import axios from 'axios';
import { Button } from '@/components/ui/button';

export default function CreateTaskPage() {
  const router = useRouter();
  const params = useParams();
  const idProjet = params.idProjet as string;

  const [taskData, setTaskData] = useState({
    NumTache: '',
    NomTache: '',
    Description: '',
    Superviseur: '',
    Employee: '',
    Status: 'TO DO',
    Datedebut: '',
    Datefin: '',
  });

  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTaskData((prev) => ({ ...prev, [name]: value }));
  };

const handleSubmit = async () => {
  const token = localStorage.getItem('token');
  if (!token) {
    alert('Token missing. Please log in.');
    return;
  }

  try {
    await axios.post(`http://localhost:3000/projet/${idProjet}/tache`, taskData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    

    alert('Task created successfully!');
    router.push(`/projets/${idProjet}`);
  } catch (err) {
    console.error(err);
    setError('Failed to create task');
  }
};
  return (
    <div className="max-w-xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">Cree une nouvelle tache</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <input name="NumTache" type="number" placeholder="Numero de la Tache" value={taskData.NumTache} onChange={handleChange} className="w-full border p-2 mb-4" />
      <input name="NomTache" placeholder="Nom de la tache" value={taskData.NomTache} onChange={handleChange} className="w-full border p-2 mb-4" />
      <textarea name="Description" placeholder="Description" value={taskData.Description} onChange={handleChange} className="w-full border p-2 mb-4" />
      <input name="Superviseur" placeholder="Superviseur Username" value={taskData.Superviseur} onChange={handleChange} className="w-full border p-2 mb-4" />
      <input name="Employee" placeholder="Employee Username" value={taskData.Employee} onChange={handleChange} className="w-full border p-2 mb-4" />
      <input name="Datedebut" type="date" value={taskData.Datedebut} onChange={handleChange} className="w-full border p-2 mb-4" />
      <input name="Datefin" type="date" value={taskData.Datefin} onChange={handleChange} className="w-full border p-2 mb-4" />

      <select name="Status" value={taskData.Status} onChange={handleChange} className="w-full border p-2 mb-4">
        <option value="TO DO">TO DO</option>
        <option value="IN PROGRESS">IN PROGRESS</option>
        <option value="DONE">DONE</option>
      </select>

      <Button onClick={handleSubmit} className="mt-4">
        Cree Tache
      </Button>
    </div>
  );
}
