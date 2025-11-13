import { render, screen } from '@testing-library/react';
import { LoadingSpinner } from '../LoadingSpinner';

describe('LoadingSpinner', () => {
  it('deve renderizar com mensagem padrão', () => {
    render(<LoadingSpinner />);
    
    expect(screen.getByText('Carregando...')).toBeInTheDocument();
  });

  it('deve renderizar com mensagem customizada', () => {
    render(<LoadingSpinner message="Aguarde..." />);
    
    expect(screen.getByText('Aguarde...')).toBeInTheDocument();
  });

  it('deve aplicar classes fullScreen quando fullScreen é true', () => {
    const { container } = render(<LoadingSpinner fullScreen />);
    
    const spinner = container.firstChild as HTMLElement;
    expect(spinner).toHaveClass('min-h-screen');
    expect(spinner).toHaveClass('bg-zinc-50');
  });

  it('deve aplicar classes padrão quando fullScreen é false', () => {
    const { container } = render(<LoadingSpinner fullScreen={false} />);
    
    const spinner = container.firstChild as HTMLElement;
    expect(spinner).toHaveClass('rounded-lg');
    expect(spinner).toHaveClass('border');
    expect(spinner).toHaveClass('bg-white');
  });

  it('deve renderizar o ícone de loading', () => {
    const { container } = render(<LoadingSpinner />);
    
    const icon = container.querySelector('svg');
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveClass('animate-spin');
  });
});

