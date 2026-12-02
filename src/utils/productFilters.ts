export const filterProducts = <T extends { price: number }>({
  products,
  priceRange,
}: {
  products: T[];
  priceRange: number;
}): T[] =>
  products.filter((product) => product.price <= priceRange);