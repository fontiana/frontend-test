import React, { useState, useEffect, useRef } from 'react';
import { useSymbols } from '../context/SymbolsContext';

const WatchList: React.FC = () => {
  const { selectedSymbols, updates } = useSymbols();
  const [lists, setLists] = useState<string[]>(['List A']);
  const [selectedList, setSelectedList] = useState('List A');
  const [symbolsByList, setSymbolsByList] = useState<Record<string, string[]>>({
    'List A': [],
  });

  const prevSelectedSymbols = useRef<string[]>([]);

  useEffect(() => {
    const prev = prevSelectedSymbols.current;
    const added = selectedSymbols.filter(s => !prev.includes(s));
    const removed = prev.filter(s => !selectedSymbols.includes(s));

    setSymbolsByList(prevLists => {
      let updated = { ...prevLists };
      if (added.length > 0) {
        updated[selectedList] = [
          ...prevLists[selectedList],
          ...added.filter(s => !prevLists[selectedList].includes(s)),
        ];
      }
      if (removed.length > 0) {
        updated[selectedList] = prevLists[selectedList].filter(s => !removed.includes(s));
      }
      return updated;
    });

    prevSelectedSymbols.current = selectedSymbols;
  }, [selectedSymbols, selectedList]);

  const handleAddList = () => {
    const nextChar = String.fromCharCode(65 + lists.length);
    const newList = `List ${nextChar}`;
    setLists([...lists, newList]);
    setSelectedList(newList);
    setSymbolsByList((prev) => ({
      ...prev,
      [newList]: [],
    }));
  };

  const addSymbolToList = (symbol: string) => {
    setSymbolsByList(prev => ({
      ...prev,
      [selectedList]: prev[selectedList].includes(symbol)
        ? prev[selectedList]
        : [...prev[selectedList], symbol],
    }));
  };

  const removeSymbolFromList = (symbol: string) => {
    setSymbolsByList(prev => ({
      ...prev,
      [selectedList]: prev[selectedList].filter(s => s !== symbol),
    }));
  };

  return (
    <div className="md:col-span-2 bg-white rounded shadow p-4 overflow-y-auto max-h-[97vh]">
      <div className="flex justify-between items-center mb-4">
        <select
          className="border rounded px-2 py-1 w-full bg-white"
          value={selectedList}
          onChange={e => setSelectedList(e.target.value)}
        >
          {lists.map(list => (
            <option key={list} value={list}>{list}</option>
          ))}
        </select>
        <button
          className="ml-3 w-8 h-8 font-bold bg-blue-600 rounded-full hover:bg-blue-400 transition-colors text-white flex items-center justify-center"
          onClick={handleAddList}
        >
          +
        </button>
      </div>

      <table className="w-full text-sm text-left">
        <thead>
          <tr className="border-b font-semibold">
            <th className="py-2 px-2">Symbol</th>
            <th className="py-2 px-2">Last Price</th>
            <th className="py-2 px-2">Best Price</th>
            <th className="py-2 px-2">Ask Price</th>
            <th className="py-2 px-2">Change %</th>
          </tr>
        </thead>
        <tbody>
          {(symbolsByList[selectedList] || []).map((symbol) => {
            const update = updates[symbol];
            return (
              <tr key={symbol} className="border-b">
                <td className="py-2 px-2">{symbol}</td>
                <td className="py-2 px-2">{update?.c || '-'}</td>
                <td className="py-2 px-2">{update?.b || '-'}</td>
                <td className="py-2 px-2">{update?.a || '-'}</td>
                <td className="py-2 px-2  inline-block">
                  <span className="text-green-600 bg-green-100 rounded-full px-2">
                    {update?.P || '-'}%
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default WatchList;