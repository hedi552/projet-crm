'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';

export default function SoumettreTachePage() {
  const router = useRouter();
  const { idProjet, NumTache } = useParams();

  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] || null;
    setFile(selected);
  };

  const handleSubmit = async () => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Authentication required.');

    if (!file) {
      setError('Veuillez sélectionner un fichier.');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('fichier', file);

      await axios.post(
        `http://localhost:3000/projet/${idProjet}/tache/${NumTache}/soumettre`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      setSuccess('Soumission réussie !');
      setError('');
    } catch (err) {
      console.error(err);
      setError('Erreur lors de la soumission.');
      setSuccess('');
    }
  };

  return (
    <div className="max-w-xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">Soumettre la Tâche #{NumTache}</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}
      {success && <p className="text-green-600 mb-4">{success}</p>}

      <input
        type="file"
        onChange={handleFileChange}
        className="w-full border p-2 mb-4"
      />

      <Button
        onClick={handleSubmit}
        className="mt-4 px-4 py-2 "
      >
        Soumettre le fichier
      </Button>

      <Button
        onClick={() => router.back()}
        className="mt-4"
      >
        Retour
      </Button>
    </div>
    
  );
}
