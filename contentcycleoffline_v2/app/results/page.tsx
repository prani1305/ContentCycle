'use client';

import { useEffect, useState } from 'react';
import { ThemeCard } from '@/components/ThemeCard';
import { TopRankedPosts } from '@/components/TopRankedPosts';
import { ExportButtons } from '@/components/ExportButtons';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Download, BarChart3 } from 'lucide-react';
import Link from 'next/link';

interface ProcessedResult {
  themes: any[];
  ranked: any[];
  wordCount: number;
}

export default function ResultsPage() {
  const [result, setResult] = useState<ProcessedResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem('result');
    if (stored) {
      setResult(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your results...</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No Results Found</h2>
          <p className="text-gray-600 mb-6">Please upload some content first</p>
          <Link href="/">
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <Link href="/">
              <Button variant="ghost" className="mb-2">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-800">Content Analysis Complete</h1>
            <p className="text-gray-600 mt-2">
              Extracted {result.themes.length} themes from {result.wordCount.toLocaleString()} words
            </p>
          </div>
          <ExportButtons result={result} />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-emerald-600">{result.themes.length}</div>
              <div className="text-sm text-gray-600">Themes Extracted</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-emerald-600">
                {result.themes.reduce((acc, theme) => acc + (theme.importance_score || 0), 0) / result.themes.length}
              </div>
              <div className="text-sm text-gray-600">Avg Importance</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-emerald-600">
                {result.ranked.length}
              </div>
              <div className="text-sm text-gray-600">Content Pieces</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-emerald-600">
                {Math.round(result.wordCount / 200)}min
              </div>
              <div className="text-sm text-gray-600">Reading Time</div>
            </CardContent>
          </Card>
        </div>

        {/* Top Ranked Posts */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="w-6 h-6 text-emerald-600" />
            <h2 className="text-2xl font-bold text-gray-800">Top Performing Content</h2>
            <Badge variant="secondary" className="ml-2">
              AI-Ranked
            </Badge>
          </div>
          <TopRankedPosts ranked={result.ranked} />
        </section>

        {/* All Themes */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Extracted Themes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {result.themes.map((theme, index) => (
              <ThemeCard key={theme.theme_id} theme={theme} index={index} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}