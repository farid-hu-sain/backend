import { categories } from "../models/category.model";

// get all
export const getAllCategories = () => {
    return {categories: categories, total: categories.length}
}

// get user by Id
export const getCategoryById = (id: string) => { const numId = parseInt(id); 
const category = categories.find(p => p.id === numId);

    if (!category) {
     throw new Error ('buku tidak ditemukan')
    }

return category
}

// search category
export const searchCategory = (nama?: string, deskripsi?: string, penerbit?: string ) => {
    let result = categories

    if (nama) {
        result = result.filter(p => 
          p.nama.toLowerCase().includes((nama as string).toLowerCase())
        );
      }
    if (deskripsi) {
        result = result.filter(p => 
          p.deskripsi.toLowerCase().includes((deskripsi as string).toLowerCase())
        );
      }
    return result
}

// create category
export const createCategory = (nama: string, deskripsi: string) =>{
    const newBook = {
        id: categories.length + 1,
        nama,
        deskripsi,
    }
    categories.push(newBook)
    return categories
}

// update category
export const updateCategory = (id: string, data: any) => {
    const numId = parseInt(id)
    const index = categories.findIndex(p => p.id === numId)

    if(index === -1) {
        throw new Error ('buku tidak ditemukan')
    }
    categories[index] = {...categories[index], ...data}
    return categories[index]
}

export const deleteCategory = (id: string) => {
    const numid = parseInt(id);
  const index = categories.findIndex(p => p.id === numid)

  if (index === -1) {
     throw new Error('user tidak ditemukan')
  }

  const deleted = categories.splice(index, 1);

  return deleted
}