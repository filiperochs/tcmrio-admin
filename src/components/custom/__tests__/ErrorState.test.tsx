import { render, screen } from '@testing-library/react';
import { ErrorState } from '../ErrorState';

describe('ErrorState', () => {
  it('deve renderizar mensagem padrão quando não fornecida', () => {
    render(<ErrorState />);

    expect(screen.getByText('Erro ao carregar dados')).toBeInTheDocument();
  });

  it('deve renderizar mensagem customizada', () => {
    render(<ErrorState message="Erro ao buscar dados" />);

    expect(screen.getByText('Erro ao buscar dados')).toBeInTheDocument();
  });

  it('deve renderizar descrição quando fornecida', () => {
    render(
      <ErrorState
        message="Erro"
        description="Detalhes do erro"
      />
    );

    expect(screen.getByText('Detalhes do erro')).toBeInTheDocument();
  });

  it('não deve renderizar descrição quando não fornecida', () => {
    const { container } = render(<ErrorState message="Erro" />);

    const description = container.querySelector('.text-xs.text-red-600');
    expect(description).not.toBeInTheDocument();
  });

  it('deve aplicar classes CSS corretas', () => {
    const { container } = render(<ErrorState message="Erro" />);

    const errorContainer = container.firstChild as HTMLElement;
    expect(errorContainer).toHaveClass(
      'rounded-lg',
      'border',
      'border-red-200',
      'bg-red-50',
      'p-6',
      'text-center'
    );

    const message = screen.getByText('Erro');
    expect(message).toHaveClass('text-sm', 'font-medium', 'text-red-800');
  });
});

