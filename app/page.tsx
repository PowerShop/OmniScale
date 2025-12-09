'use client';

import { useState, useEffect } from 'react';
import NumberTable from '@/components/NumberTable';
import { formatNumber, getNumberInfo, parseNumberInput } from '@/lib/formatNumber';

export default function Home() {
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState<{
    formatted: string;
    fullName: string;
    scientific: string;
  } | null>(null);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (!inputValue.trim()) {
      setResult(null);
      setError('');
      return;
    }

    try {
      const parsedNumber = parseNumberInput(inputValue);
      
      if (isNaN(parsedNumber) || !isFinite(parsedNumber)) {
        setError('Invalid number format');
        setResult(null);
        return;
      }

      const info = getNumberInfo(parsedNumber);
      setResult({
        formatted: info.abbreviation,
        fullName: info.fullName,
        scientific: info.scientificNotation
      });
      setError('');
    } catch (err) {
      setError('Error processing number');
      setResult(null);
    }
  }, [inputValue]);

  const exampleNumbers = [
    { label: '50,000', value: '50000' },
    { label: '1 Million', value: '1000000' },
    { label: '1e30', value: '1e30' },
    { label: '1e129', value: '1e129' },
    { label: '5.5e42', value: '5.5e42' },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-4">
            Big Numbers Calculator
          </h1>
          <p className="text-gray-300 text-lg">
            Idle/Clicker RPG Number Reference & Converter
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <span className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-cyan-300 text-xs">
              Next.js 14
            </span>
            <span className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300 text-xs">
              TypeScript
            </span>
            <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 rounded-full text-emerald-300 text-xs">
              Tailwind CSS
            </span>
          </div>
        </div>

        {/* Calculator Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-gray-900/70 rounded-xl border border-gray-700 p-8 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white">Number Converter</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="number-input" className="block text-sm font-medium text-gray-300 mb-2">
                  Enter a number (e.g., 50000, 1e129, 5.5e30)
                </label>
                <input
                  id="number-input"
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type a number..."
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                />
              </div>

              {/* Quick Examples */}
              <div>
                <p className="text-sm text-gray-400 mb-2">Quick Examples:</p>
                <div className="flex flex-wrap gap-2">
                  {exampleNumbers.map((example, index) => (
                    <button
                      key={index}
                      onClick={() => setInputValue(example.value)}
                      className="px-3 py-1 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-md text-sm text-gray-300 transition-colors"
                    >
                      {example.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Error Display */}
              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              {/* Result Display */}
              {result && !error && (
                <div className="mt-6 p-6 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Game Notation</p>
                      <p className="text-2xl font-bold text-emerald-400">{result.formatted}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Full Name</p>
                      <p className="text-lg font-semibold text-white">{result.fullName}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Scientific Notation</p>
                      <p className="text-lg font-mono text-purple-300">{result.scientific}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reference Table Section */}
        <div className="max-w-6xl mx-auto">
          <NumberTable />
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-400 text-sm">
          <p>Built for Idle/Clicker RPG Games • Supports up to 1e150</p>
          <p className="mt-2">Latin prefix system for accurate number naming</p>
        </div>
      </div>
    </main>
  );
}
