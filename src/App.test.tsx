import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('App component', () => {
  it('renderiza o campo de busca', () => {
    render(<App />);
    const input = screen.getByPlaceholderText(/search/i);
    expect(input).toBeInTheDocument();
  });

  it('renderiza a tabela de símbolos', () => {
    render(<App />);
    const symbolHeader = screen.getAllByText(/symbol/i)[0];
    expect(symbolHeader).toBeInTheDocument();
    const addButton = screen.getByRole('button', { name: /add to list/i });
    expect(addButton).toBeInTheDocument();
  });

  it('renderiza a tabela de watchlist', () => {
    render(<App />);
    const lastPriceHeader = screen.getByText(/last price/i);
    const bestPriceHeader = screen.getByText(/best price/i);
    const askPriceHeader = screen.getByText(/ask price/i);
    const changeHeader = screen.getByText(/change %/i);
    expect(lastPriceHeader).toBeInTheDocument();
    expect(bestPriceHeader).toBeInTheDocument();
    expect(askPriceHeader).toBeInTheDocument();
    expect(changeHeader).toBeInTheDocument();
  });

  it('renderiza o seletor de listas', () => {
    render(<App />);
    const select = screen.getByRole('combobox');
    expect(select).toBeInTheDocument();
    expect(screen.getByRole('option', { name: /list a/i })).toBeInTheDocument();
  });

  it('renderiza o botão de adicionar lista', () => {
    render(<App />);
    const addListButton = screen.getByRole('button', { name: '+' });
    expect(addListButton).toBeInTheDocument();
  });
});