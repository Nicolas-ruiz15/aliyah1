'use client';

import React, { useState, useEffect } from 'react';
import { Search, Filter, Calendar, ExternalLink, Clock, Eye } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

interface Article {
  id: string;
  title: string;
  titleTranslated: string;
  summary: string;
  summaryTranslated: string;
  url: string;
  imageUrl?: string;
  publishedAt: string;
  source: {
    name: string;
    nameHebrew?: string;
  };
  isFeatured: boolean;
}

export default function NoticiasPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSource, setSelectedSource] = useState<string>('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const mockArticles: Article[] = [
    {
      id: '1',
      title: 'New Immigration Law Approved',
      titleTranslated: 'Nueva Ley de Inmigración Aprobada',
      summary: 'Israeli parliament approves new immigration benefits for Orthodox families',
      summaryTranslated: 'El parlamento israelí aprueba nuevos beneficios de inmigración para familias ortodoxas',
      url: 'https://example.com/news/1',
      imageUrl: '/images/news-placeholder.jpg',
      publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      source: { name: 'Times of Israel', nameHebrew: 'טיימס אוף ישראל' },
      isFeatured: true
    },
    {
      id: '2',
      title: 'Hebrew Language Programs Expanded',
      titleTranslated: 'Programas de Idioma Hebreo Ampliados',
      summary: 'Government announces expansion of Hebrew learning programs for new immigrants',
      summaryTranslated: 'El gobierno anuncia la expansión de programas de aprendizaje de hebreo para nuevos inmigrantes',
      url: 'https://example.com/news/2',
      publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      source: { name: 'Jerusalem Post', nameHebrew: 'ג\'רוזלם פוסט' },
      isFeatured: false
    },
    {
      id: '3',
      title: 'Housing Initiative for Olim',
      titleTranslated: 'Iniciativa de Vivienda para Olim',
      summary: 'New affordable housing project launches in Jerusalem for recent immigrants',
      summaryTranslated: 'Nuevo proyecto de vivienda asequible se lanza en Jerusalén para inmigrantes recientes',
      url: 'https://example.com/news/3',
      publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      source: { name: 'Israel National News', nameHebrew: 'ערוץ 7' },
      isFeatured: false
    }
  ];

  useEffect(() => {
    // Simular carga de datos
    setTimeout(() => {
      setArticles(mockArticles);
      setTotalPages(3);
      setLoading(false);
    }, 1000);
  }, [currentPage, searchTerm, selectedSource]);

  const formatTimeAgo = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `hace ${diffInMinutes} minutos`;
    } else if (diffInMinutes < 1440) {
      const hours = Math.floor(diffInMinutes / 60);
      return `hace ${hours} hora${hours > 1 ? 's' : ''}`;
    } else {
      const days = Math.floor(diffInMinutes / 1440);
      return `hace ${days} día${days > 1 ? 's' : ''}`;
    }
  };

  const featuredArticles = articles.filter(article => article.isFeatured);
  const regularArticles = articles.filter(article => !article.isFeatured);

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header de la página */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Noticias de Israel
          </h1>
          <p className="text-gray-600">
            Mantente informado con las últimas noticias desde Eretz Israel
          </p>
          <p className="text-sm hebrew text-tekhelet-700 mt-1">
            חדשות מארץ ישראל
          </p>
        </div>

        {/* Filtros y búsqueda */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Buscar noticias..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              leftIcon={<Search className="h-4 w-4" />}
            />
          </div>
          
          <div className="flex gap-2">
            <select 
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-tekhelet-500"
            >
              <option value="">Todas las fuentes</option>
              <option value="times-of-israel">Times of Israel</option>
              <option value="jerusalem-post">Jerusalem Post</option>
              <option value="israel-national-news">Israel National News</option>
            </select>
            
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filtros
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <Card key={i} className="animate-pulse">
                <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                <CardContent className="p-4">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            {/* Noticias destacadas */}
            {featuredArticles.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                  Noticias Destacadas
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {featuredArticles.map((article) => (
                    <Card key={article.id} variant="featured" className="overflow-hidden">
                      {article.imageUrl && (
                        <div className="h-48 bg-gray-200 overflow-hidden">
                          <img 
                            src={article.imageUrl} 
                            alt={article.titleTranslated}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <CardHeader>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-medium text-tekhelet-600 bg-tekhelet-100 px-2 py-1 rounded">
                            DESTACADA
                          </span>
                          <div className="flex items-center text-xs text-gray-500">
                            <Clock className="h-3 w-3 mr-1" />
                            {formatTimeAgo(article.publishedAt)}
                          </div>
                        </div>
                        <CardTitle className="text-xl leading-tight">
                          {article.titleTranslated}
                        </CardTitle>
                        <div className="text-sm hebrew text-gray-600">
                          {article.title}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-base mb-4">
                          {article.summaryTranslated}
                        </CardDescription>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-600">
                            <span className="font-medium">{article.source.name}</span>
                            {article.source.nameHebrew && (
                              <span className="hebrew text-xs text-gray-500 ml-2">
                                {article.source.nameHebrew}
                              </span>
                            )}
                          </div>
                          <a 
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center text-tekhelet-600 hover:text-tekhelet-700 text-sm"
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            Leer más
                            <ExternalLink className="h-3 w-3 ml-1" />
                          </a>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}

            {/* Noticias regulares */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Últimas Noticias
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regularArticles.map((article) => (
                  <Card key={article.id} variant="news" className="overflow-hidden">
                    {article.imageUrl && (
                      <div className="h-40 bg-gray-200 overflow-hidden">
                        <img 
                          src={article.imageUrl} 
                          alt={article.titleTranslated}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-500">
                          {article.source.name}
                        </span>
                        <div className="flex items-center text-xs text-gray-500">
                          <Clock className="h-3 w-3 mr-1" />
                          {formatTimeAgo(article.publishedAt)}
                        </div>
                      </div>
                      <CardTitle className="text-lg leading-tight">
                        {article.titleTranslated}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="mb-4">
                        {article.summaryTranslated}
                      </CardDescription>
                      <a 
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-tekhelet-600 hover:text-tekhelet-700 text-sm"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Leer artículo completo
                        <ExternalLink className="h-3 w-3 ml-1" />
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Paginación */}
            {totalPages > 1 && (
              <div className="flex justify-center space-x-2">
                <Button 
                  variant="outline" 
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                >
                  Anterior
                </Button>
                
                {[...Array(totalPages)].map((_, i) => (
                  <Button
                    key={i + 1}
                    variant={currentPage === i + 1 ? "default" : "outline"}
                    onClick={() => setCurrentPage(i + 1)}
                    className="w-10"
                  >
                    {i + 1}
                  </Button>
                ))}
                
                <Button 
                  variant="outline" 
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                >
                  Siguiente
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Información adicional */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Sobre las Noticias</CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <p>• Todas las noticias son traducidas automáticamente del hebreo e inglés</p>
              <p>• Actualizaciones cada hora desde fuentes oficiales israelíes</p>
              <p>• Contenido filtrado para la comunidad judía ortodoxa</p>
              <p>• Enlaces a artículos originales para verificación</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Fuentes Verificadas</CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <p>• <strong>Times of Israel:</strong> Noticias generales y política</p>
              <p>• <strong>Jerusalem Post:</strong> Internacional y economía</p>
              <p>• <strong>Israel National News:</strong> Comunidad religiosa</p>
              <p>• <strong>Haaretz:</strong> Análisis y opinión</p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}