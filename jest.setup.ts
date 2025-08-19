import '@testing-library/jest-dom';

// Mock global fetch para todos os testes
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ symbols: [] }), // retorna o formato esperado pelo hook
  })
) as jest.Mock;