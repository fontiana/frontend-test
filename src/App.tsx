import React from 'react';
import SymbolList from './components/SymbolList';
import WatchList from './components/WatchList';
import { SymbolsProvider } from './context/SymbolsContext';

const App: React.FC = () => {
  return (
    <SymbolsProvider>
      <section className="flex justify-center items-center bg-gray-100">
        <div className="grid md:grid-cols-3 w-full max-w-7xl p-4 gap-4">
          <SymbolList />
          <WatchList />
        </div>
      </section>
    </SymbolsProvider>
  );
};

export default App;