import { render, screen } from '@testing-library/react';
import RecommendationList from './RecommendationList';

describe('RecommendationList', () => {
  test('exibe estado vazio quando nao ha recomendacoes', () => {
    render(<RecommendationList recommendations={[]} />);

    expect(
      screen.getByRole('heading', { name: /lista de recomendacoes/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/nenhuma recomendacao encontrada/i)
    ).toBeInTheDocument();
  });

  test('renderiza nomes e categorias dos produtos recomendados', () => {
    const recommendations = [
      {
        id: 1,
        name: 'RD Station CRM',
        category: 'Vendas',
      },
      {
        id: 2,
        name: 'RD Station Marketing',
        category: 'Marketing',
      },
    ];

    render(<RecommendationList recommendations={recommendations} />);

    expect(screen.getByText('RD Station CRM')).toBeInTheDocument();
    expect(screen.getByText('Vendas')).toBeInTheDocument();
    expect(screen.getByText('RD Station Marketing')).toBeInTheDocument();
    expect(screen.getByText('Marketing')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });
});
