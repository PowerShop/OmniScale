'use client';

import { useMemo } from 'react';
import { generateNumberReference, type NumberFormat } from '@/lib/formatNumber';

export default function NumberTable() {
  const numberData = useMemo(() => generateNumberReference(150), []);

  return (
    <div className="w-full bg-gray-900/50 rounded-lg border border-gray-700 overflow-hidden">
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-xl font-bold text-cyan-400">Number Reference Table</h2>
        <p className="text-sm text-gray-400 mt-1">Idle Game Notation from 1K to 1e150</p>
      </div>
      
      <div className="overflow-x-auto">
        <div className="max-h-[600px] overflow-y-auto">
          <table className="w-full">
            <thead className="bg-gray-800/80 sticky top-0 z-10">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-cyan-400 uppercase tracking-wider">
                  Scientific Notation
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-cyan-400 uppercase tracking-wider">
                  Game Abbreviation
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-cyan-400 uppercase tracking-wider">
                  Full Name
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {numberData.map((item: NumberFormat, index: number) => (
                <tr 
                  key={index}
                  className="hover:bg-gray-800/40 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-purple-300">
                    {item.scientificNotation}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-emerald-400">
                    {item.abbreviation}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {item.fullName}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="p-3 bg-gray-800/40 border-t border-gray-700 text-center">
        <p className="text-xs text-gray-400">
          Total Entries: <span className="text-cyan-400 font-semibold">{numberData.length}</span>
        </p>
      </div>
    </div>
  );
}
