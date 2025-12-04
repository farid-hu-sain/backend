import { products } from "../models/product.model"

export const getAllProducts = () => {
    return { products: products, total: products.length }
}

export const getProductById = (id: string) => { const numId = parseInt(id); 

const product = products.find(p => p.id === numId);

    if (!product) {
     throw new Error ('produk tidak ditemukan')
    }

return product
}

export const searchProduct = (name? : string, min_price? : string, max_price? : string) => {
    let result = products;
    
      if (name) {
        result = result.filter(p => 
          p.nama.toLowerCase().includes((name as string).toLowerCase())
        );
      }
    
      if (max_price) {
        result = result.filter(p => p.harga <= Number(max_price));
      }
    
      if (min_price) {
        result = result.filter(p => p.harga >= Number (min_price))
      }
    return result
}

export const createProduct =  (nama: string, deskripsi: string, harga: number) => {
    const newProduct  ={
        id: products.length + 1,
        nama,
        deskripsi,
        harga
    }
    
      products.push(newProduct);

      return products
}

export const updateProduct = (id: string, data : any) => {
    const numid = parseInt(id);
      const index = products.findIndex(p => p.id === numid);
    
      if (index === -1) {
        throw new Error ('produk tidak ditemukan')
      }
      products[index] = { ...products[index], ...data }

      return products[index]
}

export const deleteProduct = (id: string) => {
    const numid = parseInt(id);
  const index = products.findIndex(p => p.id === numid)

  if (index === -1) {
     throw new Error('produk tidak ditemukan')
  }

  const deleted = products.splice(index, 1);

  return deleted
}