interface IProductItem {
  id: number,
  name: string,
  price: number,
  brand: 'Polo' | 'H&M' | 'Madame' | 'Mast & Harbour' | 'Babyhug' | 'Allen Solly Junior' | 'Kookie Kids' | 'Biba',
  usertype: 'Women' | 'Kids' | 'Men'
  category: 'Dress' | 'Tops' | 'Saree' | 'Tshirts' | 'Jeans' | 'Tops & Shirts'
}