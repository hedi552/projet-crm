'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import axios from 'axios';

export default function ProjetDetailPage() {
  const params = useParams();
  const router = useRouter();
  const idProjet = params.idProjet as string;

  const [taches, setTaches] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTaches = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Not authenticated');
        setIsLoading(false);
        return;
      }

      try {
        const response = await axios.get(`http://localhost:3000/projet/${idProjet}/tache`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = Array.isArray(response.data) ? response.data : [];
        setTaches(data);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch tasks for this project.');
      } finally {
        setIsLoading(false);
      }
    };

    if (idProjet) fetchTaches();
  }, [idProjet]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Tache pour le projet #{idProjet}
        </h1>
        <Button onClick={() => router.push(`/projets/${idProjet}/creeTache`)}>
          Ajouter Tache
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-48 rounded-lg" />
          ))}
        </div>
      ) : error ? (
        <Card>
          <CardHeader>
            <CardTitle>Error</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => window.location.reload()}>Try Again</Button>
          </CardContent>
        </Card>
      ) : taches.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Acune tache disponible</CardTitle>
            <CardDescription>
              Il n'y a pas de tache sous ce projet
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push(`/projets/${idProjet}/creeTache`)}>
              Cree Tache
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {taches.map((tache) => (
  <div
    key={tache.NumTache}
    onClick={() => router.push(`/projets/${idProjet}/tache/${tache.NumTache}/soumettre`)}
    className="cursor-pointer"
  >
    <Card className="hover:shadow-lg transition-shadow p-4 space-y-4">
      <CardHeader className="p-0">
        <CardTitle className="text-lg font-semibold">{tache.NomTache}</CardTitle>
        <CardDescription className="text-sm text-gray-500 mt-1">
          {tache.Description || 'No description available'}
        </CardDescription>
      </CardHeader>

      <CardContent className="p-0">
        <div className="flex flex-col gap-1 text-sm text-gray-600">
          <span><strong>Status:</strong> {tache.Status || 'N/A'}</span>
          <span>
            <strong>Date début:</strong>{' '}
            {tache.Datedebut ? new Date(tache.Datedebut).toLocaleDateString() : 'No start date'}
          </span>
          <span>
            <strong>Date fin:</strong>{' '}
            {tache.Datefin ? new Date(tache.Datefin).toLocaleDateString() : 'No end date'}
          </span>
        </div>

        <Button
          className="mt-4 w-fit"
          onClick={async (e) => {
            e.stopPropagation();

            const token = localStorage.getItem('token');
            if (!token) {
              alert('You must be logged in.');
              return;
            }

            try {
              const response = await fetch(
                `http://localhost:3000/projet/${idProjet}/tache/${tache.NumTache}/soumission`,
                { headers: { Authorization: `Bearer ${token}` } }
              );

              if (!response.ok) {
                const errorText = await response.text();
                console.error('Téléchargement échoué:', response.status, errorText);
                throw new Error('Téléchargement échoué');
              }

              const blob = await response.blob();
              const disposition = response.headers.get('Content-Disposition');
              const match = disposition?.match(/filename="(.+)"/);
              const filename = match?.[1] || `soumission_tache_${tache.NumTache}.bin`;

              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = filename;
              a.click();
              window.URL.revokeObjectURL(url);
            } catch (err) {
              alert('Échec du téléchargement.');
              console.error(err);
            }
          }}
        >
          Télécharger soumission
        </Button>
      </CardContent>
    </Card>
  </div>
))}
        </div>
      )}
    </div>
  );
}
