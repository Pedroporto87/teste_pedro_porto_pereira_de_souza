import recommendationService, {
  calculateProductScore,
  getScoredProducts,
  selectBestProduct,
} from './recommendation.service';
import mockProducts from '../mocks/mockProducts';

describe('recommendationService', () => {
  test('retorna recomendacao correta para SingleProduct', () => {
    const formData = {
      selectedPreferences: [mockProducts[2].preferences[0]],
      selectedFeatures: [mockProducts[2].features[1]],
      selectedRecommendationType: 'SingleProduct',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      mockProducts
    );

    expect(recommendations).toHaveLength(1);
    expect(recommendations[0].name).toBe('RD Conversas');
  });

  test('retorna recomendacoes corretas para MultipleProducts', () => {
    const formData = {
      selectedPreferences: [
        mockProducts[0].preferences[0],
        mockProducts[0].preferences[1],
        mockProducts[1].preferences[0],
      ],
      selectedFeatures: [mockProducts[0].features[2], mockProducts[1].features[1]],
      selectedRecommendationType: 'MultipleProducts',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      mockProducts
    );

    expect(recommendations).toHaveLength(2);
    expect(recommendations.map((product) => product.name)).toEqual([
      'RD Station CRM',
      'RD Station Marketing',
    ]);
  });

  test('retorna apenas o produto com maior score para SingleProduct', () => {
    const formData = {
      selectedPreferences: [mockProducts[0].preferences[0], mockProducts[1].preferences[0]],
      selectedFeatures: [mockProducts[0].features[2], mockProducts[1].features[1]],
      selectedRecommendationType: 'SingleProduct',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      mockProducts
    );

    expect(recommendations).toHaveLength(1);
    expect(recommendations[0].name).toBe('RD Station Marketing');
  });

  test('retorna o ultimo match em caso de empate para SingleProduct', () => {
    const formData = {
      selectedPreferences: [mockProducts[1].preferences[0], mockProducts[2].preferences[0]],
      selectedRecommendationType: 'SingleProduct',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      mockProducts
    );

    expect(recommendations).toHaveLength(1);
    expect(recommendations[0].name).toBe('RD Conversas');
  });

  test('calcula score somando matches de preferencias e funcionalidades', () => {
    const formData = {
      selectedPreferences: [mockProducts[0].preferences[0], mockProducts[0].preferences[1]],
      selectedFeatures: [mockProducts[0].features[2]],
    };

    const score = calculateProductScore(mockProducts[0], formData);

    expect(score).toBe(3);
  });

  test('retorna lista vazia quando nenhuma escolha corresponde aos produtos', () => {
    const formData = {
      selectedPreferences: ['Preferencia inexistente'],
      selectedFeatures: ['Funcionalidade inexistente'],
      selectedRecommendationType: 'MultipleProducts',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      mockProducts
    );

    expect(recommendations).toEqual([]);
  });

  test('recomenda produtos usando apenas funcionalidades selecionadas', () => {
    const formData = {
      selectedPreferences: [],
      selectedFeatures: [mockProducts[3].features[0]],
      selectedRecommendationType: 'SingleProduct',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      mockProducts
    );

    expect(recommendations).toHaveLength(1);
    expect(recommendations[0].name).toBe('RD Mentor AI');
  });

  test('usa MultipleProducts como comportamento padrao quando o tipo nao foi informado', () => {
    const formData = {
      selectedPreferences: [mockProducts[0].preferences[0], mockProducts[1].preferences[0]],
      selectedFeatures: [],
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      mockProducts
    );

    expect(recommendations.map((product) => product.name)).toEqual([
      'RD Station CRM',
      'RD Station Marketing',
    ]);
  });

  test('permite estender criterios de score sem alterar a regra principal', () => {
    const products = [
      {
        id: 1,
        name: 'Produto Pequenas Empresas',
        category: 'Vendas',
        preferences: [],
        features: [],
        audiences: ['Pequenas empresas'],
      },
      {
        id: 2,
        name: 'Produto Enterprise',
        category: 'Vendas',
        preferences: [],
        features: [],
        audiences: ['Grandes empresas'],
      },
    ];

    const formData = {
      selectedAudiences: ['Grandes empresas'],
      selectedRecommendationType: 'SingleProduct',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      products,
      [{ selectedKey: 'selectedAudiences', productKey: 'audiences' }]
    );

    expect(recommendations).toHaveLength(1);
    expect(recommendations[0].name).toBe('Produto Enterprise');
  });

  test('retorna produtos pontuados somente quando possuem score maior que zero', () => {
    const formData = {
      selectedPreferences: [mockProducts[1].preferences[0]],
      selectedFeatures: [],
    };

    const scoredProducts = getScoredProducts(formData, mockProducts);

    expect(scoredProducts).toHaveLength(1);
    expect(scoredProducts[0]).toMatchObject({
      product: expect.objectContaining({ name: 'RD Station Marketing' }),
      score: 1,
    });
  });

  test('selectBestProduct escolhe o ultimo produto em caso de empate', () => {
    const bestProduct = selectBestProduct([
      { product: { name: 'Primeiro' }, score: 2 },
      { product: { name: 'Segundo' }, score: 2 },
    ]);

    expect(bestProduct.product.name).toBe('Segundo');
  });
});
