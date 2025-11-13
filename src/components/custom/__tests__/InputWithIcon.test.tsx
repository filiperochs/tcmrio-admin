import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Mail } from 'lucide-react';
import { InputWithIcon } from '../InputWithIcon';

describe('InputWithIcon', () => {
  it('deve renderizar label e input', () => {
    render(
      <InputWithIcon
        icon={Mail}
        label="Email"
        id="email"
        type="email"
      />
    );

    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email');
  });

  it('deve renderizar o ícone', () => {
    const { container } = render(
      <InputWithIcon
        icon={Mail}
        label="Email"
        id="email"
      />
    );

    const icon = container.querySelector('svg');
    expect(icon).toBeInTheDocument();
  });

  it('deve permitir digitação no input', async () => {
    const user = userEvent.setup();

    render(
      <InputWithIcon
        icon={Mail}
        label="Email"
        id="email"
        type="email"
      />
    );

    const input = screen.getByLabelText('Email');
    await user.type(input, 'test@example.com');

    expect(input).toHaveValue('test@example.com');
  });

  it('deve aplicar placeholder quando fornecido', () => {
    render(
      <InputWithIcon
        icon={Mail}
        label="Email"
        id="email"
        placeholder="Digite seu email"
      />
    );

    expect(screen.getByPlaceholderText('Digite seu email')).toBeInTheDocument();
  });

  it('deve desabilitar input quando disabled é true', () => {
    render(
      <InputWithIcon
        icon={Mail}
        label="Email"
        id="email"
        disabled
      />
    );

    const input = screen.getByLabelText('Email');
    expect(input).toBeDisabled();
    expect(input).toHaveClass('disabled:bg-zinc-50', 'disabled:cursor-not-allowed');
  });

  it('deve aplicar classes CSS corretas', () => {
    const { container } = render(
      <InputWithIcon
        icon={Mail}
        label="Email"
        id="email"
      />
    );

    const input = container.querySelector('input');
    expect(input).toHaveClass(
      'w-full',
      'rounded-lg',
      'border',
      'border-zinc-200',
      'bg-white',
      'pl-10'
    );
  });
});

