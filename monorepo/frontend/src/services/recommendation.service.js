const DEFAULT_CRITERIA = [
  {
    selectedKey: 'selectedPreferences',
    productKey: 'preferences',
  },
  {
    selectedKey: 'selectedFeatures',
    productKey: 'features',
  },
];

export const calculateProductScore = (
  product,
  formData = {},
  criteria = DEFAULT_CRITERIA
) => {
  return criteria.reduce((score, { selectedKey, productKey }) => {
    const selectedValues = formData[selectedKey] || [];
    const productValues = product[productKey] || [];

    const matches = selectedValues.filter((selectedValue) =>
      productValues.includes(selectedValue)
    ).length;

    return score + matches;
  }, 0);
};

export const getScoredProducts = (
  formData = {},
  products = [],
  criteria = DEFAULT_CRITERIA
) => {
  return products
    .map((product) => ({
      product,
      score: calculateProductScore(product, formData, criteria),
    }))
    .filter(({ score }) => score > 0);
};

export const selectBestProduct = (scoredProducts = []) => {
  return scoredProducts.reduce((bestProduct, currentProduct) => {
    if (!bestProduct || currentProduct.score >= bestProduct.score) {
      return currentProduct;
    }

    return bestProduct;
  }, null);
};

const getRecommendations = (
  formData = { selectedPreferences: [], selectedFeatures: [] },
  products = [],
  criteria = DEFAULT_CRITERIA
) => {
  const {
    selectedRecommendationType = 'MultipleProducts',
  } = formData;

  const scoredProducts = getScoredProducts(formData, products, criteria);

  if (selectedRecommendationType === 'SingleProduct') {
    const bestMatch = selectBestProduct(scoredProducts);

    return bestMatch ? [bestMatch.product] : [];
  }

  return scoredProducts.map(({ product }) => product);
};

const recommendationService = { getRecommendations };

export default recommendationService;
