/**
 * Tipagem para os itens do Mock
 */
type Items = {
  id: Number;
  name: String;
  category: String;
  value: Number;
};

/**
 * Dados simulados de produtos
 */
const mock: Items[] = [
  { id: 1, name: "Produto 1A", category: "A", value: 100 },
  { id: 2, name: "Produto 2A", category: "A", value: 100 },
  { id: 3, name: "Produto 1B", category: "B", value: 100 },
  { id: 4, name: "Produto 2B", category: "B", value: 100 },
  { id: 5, name: "Produto 1C", category: "C", value: 100 },
  { id: 6, name: "Produto 1D", category: "D", value: 100 },
  { id: 7, name: "Produto 2D", category: "D", value: 100 },
  { id: 8, name: "Produto 3D", category: "D", value: 100 },
];

/**
 * Simula uma chamada de API assíncrona para buscar os produtos
 * @returns {Promise<Items[]>} Uma promessa que resolve com a lista de produtos após 2 segundos
 */
const mockFetch = (): Promise<Items[]> =>
  new Promise((resolve) => setTimeout(() => resolve(mock), 2000));

export default mockFetch;
