import React, { useState } from 'react';
import { useSymbols } from '../context/SymbolsContext';

const SymbolList: React.FC = () => {
  const { symbols, selectedSymbols, toggleSymbol } = useSymbols();
  const [search, setSearch] = useState('');
  const [checked, setChecked] = useState<string[]>([]);

  const filteredSymbols = symbols.filter((s) =>
    s.symbol.toLowerCase().includes(search.toLowerCase())
  );

  const handleCheck = (symbol: string) => {
    setChecked((prev) =>
      prev.includes(symbol)
        ? prev.filter((s) => s !== symbol)
        : [...prev, symbol]
    );
    if (selectedSymbols.includes(symbol)) {
      toggleSymbol(symbol);
    }
  };

  const handleAddToList = () => {
    checked.forEach((symbol) => {
      if (!selectedSymbols.includes(symbol)) {
        toggleSymbol(symbol);
      }
    });
  };

  return (
    <div className="bg-white rounded shadow p-4 flex flex-col">
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3 py-2 border rounded"
        />
      </div>
      <div className="flex-1 overflow-y-auto max-h-[25vh] md:max-h-[80vh]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-2 px-2">
                <input
                  type="checkbox"
                  className="mr-2"
                  checked={
                    filteredSymbols.slice(0, 50).every((s) => checked.includes(s.symbol)) &&
                    filteredSymbols.slice(0, 50).length > 0
                  }
                  onChange={() => {
                    const visibleSymbols = filteredSymbols.slice(0, 50).map((s) => s.symbol);
                    const allChecked = visibleSymbols.every((symbol) => checked.includes(symbol));
                    if (allChecked) {
                      setChecked((prev) => prev.filter((s) => !visibleSymbols.includes(s)));
                    } else {
                      setChecked((prev) => [
                        ...prev,
                        ...visibleSymbols.filter((symbol) => !prev.includes(symbol)),
                      ]);
                    }
                  }}
                />
              </th>
              <th className="py-2 px-2 font-semibold">Symbol</th>
            </tr>
          </thead>
          <tbody>
            {filteredSymbols.slice(0, 50).map((s) => (

              <tr className="border-b" key={s.symbol}>
                <td className="py-2 px-2 w-[50px]">
                  <input
                    type="checkbox"
                    checked={checked.includes(s.symbol)}
                    onChange={() => handleCheck(s.symbol)}
                    className="mr-2"
                  />

                </td>
                <td className="py-2 px-2">{s.symbol}</td>
              </tr>
            ))}

          </tbody>
        </table>
      </div>
      <button
        className="mt-4 bg-cyan-600 hover:bg-cyan-700 text-white py-2 rounded"
        onClick={handleAddToList}
        disabled={checked.length === 0}
      >
        Add to list
      </button>
    </div>
  );
};

export default SymbolList;