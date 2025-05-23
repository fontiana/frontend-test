import SymbolSearch from '@/components/SymbolSearch';
import { render, screen, fireEvent } from '@testing-library/react';

describe('SymbolSearch component', () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it('should render input with correct initial value and placeholder', () => {
    render(<SymbolSearch value="AAPL" onChange={mockOnChange} />);

    const input = screen.getByPlaceholderText('Search Symbol') as HTMLInputElement;
    expect(input).toBeInTheDocument();
    expect(input.value).toBe('AAPL');
  });

  it('should call onChange with input value when typing', () => {
    render(<SymbolSearch value="" onChange={mockOnChange} />);

    const input = screen.getByPlaceholderText('Search Symbol');
    fireEvent.change(input, { target: { value: 'GOOG' } });

    expect(mockOnChange).toHaveBeenCalledTimes(1);
    expect(mockOnChange).toHaveBeenCalledWith('GOOG');
  });

  it('should render the search button with icon', () => {
    render(<SymbolSearch value="" onChange={mockOnChange} />);

    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();

    // O FiSearch é um SVG, então verificamos se existe algum SVG dentro do botão
    expect(button.querySelector('svg')).toBeInTheDocument();
  });
});
