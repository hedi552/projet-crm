'use client';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useProjects } from '@/hooks/useProjects';
import { useEffect, useState } from 'react';

export default function ProjetsPage() {
  const router = useRouter();
  const { data: projets, isLoading, error } = useProjects();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const handleDownload = async (idProjet: number) => {
    const token = localStorage.getItem('token');
    if (!token) return alert('You must be logged in.');

    try {
      const response = await fetch(`http://localhost:3000/projet/${idProjet}/fichier`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error('Download failed');

      const blob = await response.blob();


      const disposition = response.headers.get('Content-Disposition');
      const match = disposition?.match(/filename="(.+)"/);
      const filename = match?.[1] || `projet_${idProjet}.bin`;


      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert('Could not download the file');
    }
  };

  if (!hasMounted) {
    return null;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Erreur</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-red-500">Chargement de projets echoue</p>
            <Button onClick={() => window.location.reload()} className="mt-4">
              Essai encore
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
        <Button onClick={() => router.push('/projets/creeProjet')}>
          Cree un Projet
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-48 rounded-lg" />
          ))}
        </div>
      ) : projets?.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Pas de Projet</CardTitle>
            <CardDescription>
              Vous n'avez pas cree un projet
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push('/projets/creeProjet')}>
              Cree votre premier projet
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projets.map((projet) => (
            <Card
  key={projet.idProjet}
  className="hover:shadow-lg transition-shadow cursor-pointer p-4 space-y-4"
  onClick={() => router.push(`/projets/${projet.idProjet}`)}
>
  <CardHeader className="p-0">
    <CardTitle className="text-lg font-semibold">{projet.NomProjet}</CardTitle>
    <CardDescription className="text-sm text-gray-500 mt-1">
      {projet.Description || 'No description available'}
    </CardDescription>
  </CardHeader>

  <CardContent className="p-0">
    <div className="flex flex-col gap-2 text-sm text-gray-600">
      <div><strong>Status:</strong> {projet.Status || 'N/A'}</div>
      <div>
        <strong>Date début:</strong>{' '}
        {projet.Datedebut
          ? new Date(projet.Datedebut).toLocaleDateString()
          : 'Pas de date de debut'}
      </div>
      <div>
        <strong>Date fin:</strong>{' '}
        {projet.Datefin
          ? new Date(projet.Datefin).toLocaleDateString()
          : 'Pas de date de fin'}
      </div>

      {projet.fichier && (
        <Button
          className="mt-3 w-fit"
          onClick={(e) => {
            e.stopPropagation();
            handleDownload(projet.idProjet);
          }}
        >
          Télécharger le fichier
        </Button>
      )}
    </div>
  </CardContent>
</Card>
          ))}
        </div>
      )}
    </div>
  );
}
