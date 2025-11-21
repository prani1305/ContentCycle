// components/LoadingWave.tsx (update the logo section)
'use client';

import { Progress } from '@/components/ui/progress';
import Image from 'next/image';

interface LoadingWaveProps {
  progress: number;
}

export function LoadingWave({ progress }: LoadingWaveProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        {/* Logo */}
        <div className="mb-8">
          <div className="w-20 h-20 relative mx-auto mb-4">
            <Image
              src="/logo.png"
              alt="ContentCycle Logo"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Rest of the component remains the same */}
        <div className="flex justify-center items-end space-x-1 mb-8 h-12">
          <div className="w-2 bg-emerald-500 rounded-t-lg animate-wave h-4 wave-delay-0" />
          <div className="w-2 bg-emerald-500 rounded-t-lg animate-wave h-8 wave-delay-1" />
          <div className="w-2 bg-emerald-500 rounded-t-lg animate-wave h-12 wave-delay-2" />
          <div className="w-2 bg-emerald-500 rounded-t-lg animate-wave h-16 wave-delay-3" />
          <div className="w-2 bg-emerald-500 rounded-t-lg animate-wave h-20 wave-delay-4" />
          <div className="w-2 bg-emerald-500 rounded-t-lg animate-wave h-16 wave-delay-5" />
          <div className="w-2 bg-emerald-500 rounded-t-lg animate-wave h-12 wave-delay-6" />
          <div className="w-2 bg-emerald-500 rounded-t-lg animate-wave h-8 wave-delay-7" />
        </div>

        {/* Progress */}
        <div className="space-y-4">
          <Progress value={progress} className="h-2 bg-emerald-100" />
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-gray-800">
              {progress < 30 && "Reading your content..."}
              {progress >= 30 && progress < 60 && "Extracting key themes..."}
              {progress >= 60 && progress < 90 && "Generating content..."}
              {progress >= 90 && "Finalizing your content cycle..."}
            </h3>
            <p className="text-sm text-gray-600">
              This usually takes 30-60 seconds depending on content length
            </p>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-8 p-4 bg-white/50 rounded-lg border border-emerald-100">
          <p className="text-xs text-gray-600">
            💡 <strong>Pro tip:</strong> Longer content (2,000+ words) produces better theme extraction and more diverse outputs
          </p>
        </div>
      </div>
    </div>
  );
}