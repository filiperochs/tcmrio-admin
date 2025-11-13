import { render, screen } from '@testing-library/react';
import { StatCard } from '../StatCard';

describe('StatCard', () => {
  it('deve renderizar valor e label', () => {
    render(<StatCard value={100} label="Total" />);
    
    expect(screen.getByText('100')).toBeInTheDocument();
    expect(screen.getByText('Total')).toBeInTheDocument();
  });

  it('deve renderizar valor como string', () => {
    render(<StatCard value="N/A" label="Total" />);
    
    expect(screen.getByText('N/A')).toBeInTheDocument();
  });

  it('deve aplicar cor padrão quando valueColor não é fornecido', () => {
    const { container } = render(<StatCard value={100} label="Total" />);
    
    const valueElement = container.querySelector('.text-zinc-900');
    expect(valueElement).toBeInTheDocument();
  });

  it('deve aplicar cor verde quando valueColor é "green"', () => {
    const { container } = render(
      <StatCard value={100} label="Total" valueColor="green" />
    );
    
    const valueElement = container.querySelector('.text-green-600');
    expect(valueElement).toBeInTheDocument();
  });

  it('deve aplicar cor vermelha quando valueColor é "red"', () => {
    const { container } = render(
      <StatCard value={100} label="Total" valueColor="red" />
    );
    
    const valueElement = container.querySelector('.text-red-600');
    expect(valueElement).toBeInTheDocument();
  });

  it('deve aplicar cor zinc quando valueColor é "zinc"', () => {
    const { container } = render(
      <StatCard value={100} label="Total" valueColor="zinc" />
    );
    
    const valueElement = container.querySelector('.text-zinc-600');
    expect(valueElement).toBeInTheDocument();
  });

  it('deve aplicar classes CSS corretas', () => {
    const { container } = render(<StatCard value={100} label="Total" />);
    
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveClass('rounded-lg', 'border', 'border-zinc-200', 'bg-white', 'p-4');
  });
});

