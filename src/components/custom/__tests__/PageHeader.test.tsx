import { render, screen } from '@testing-library/react';
import { PageHeader } from '../PageHeader';

describe('PageHeader', () => {
  it('deve renderizar o título', () => {
    render(<PageHeader title="Teste" />);
    
    expect(screen.getByText('Teste')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Teste');
  });

  it('deve renderizar a descrição quando fornecida', () => {
    render(
      <PageHeader 
        title="Teste" 
        description="Descrição do teste" 
      />
    );
    
    expect(screen.getByText('Descrição do teste')).toBeInTheDocument();
  });

  it('não deve renderizar a descrição quando não fornecida', () => {
    const { container } = render(<PageHeader title="Teste" />);
    
    const description = container.querySelector('p');
    expect(description).not.toBeInTheDocument();
  });

  it('deve aplicar classes CSS corretas', () => {
    const { container } = render(<PageHeader title="Teste" />);
    
    const header = container.firstChild as HTMLElement;
    expect(header).toHaveClass('mb-6');
    
    const title = screen.getByRole('heading', { level: 2 });
    expect(title).toHaveClass('text-2xl', 'font-bold', 'text-zinc-900');
  });
});

