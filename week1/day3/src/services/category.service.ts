import { type Category, categories } from '../models/category.model';

// Get All Categories
export const getAllCategories = () => {
    return { 
        categories: categories, 
        total: categories.length 
    };
};

// Get Category by ID
export const getCategoryById = (id: string) => { 
    const categoryId = parseInt(id);
    const category = categories.find(p => p.id === categoryId);

    if (!category) {
        throw new Error('Kategori tidak ditemukan');
    }

    return category;
};


export const createCategory = (name: string, umur: number) => {
   
    if (!name || name.trim() === '') {
        throw new Error('Nama dan kategori tidak boleh kosong');
    }

    const newCategory: Category = {
        id: categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1,
        name: name.trim(),
        umur
    };
   
    categories.push(newCategory);
    return newCategory;
};


export const searchCategory = (name? : string, umur? : string) => {
    let result = categories;
    
      if (name) {
        result = result.filter(p => 
          p.name.toLowerCase().includes((name as string).toLowerCase())
        );
      }
    
      if (umur) {
        result = result.filter(p => p.umur = Number(umur));
      }
    
      
    return result
}


export const deleteCategory = (id: string) => {
    const categoryId = parseInt(id);
    const index = categories.findIndex(c => c.id === categoryId);
    
    if (index === -1) {
        throw new Error('Kategori tidak ditemukan');
    }
    
    const deletedCategory = categories.splice(index, 1)[0];
    return {
        message: 'Kategori berhasil dihapus',
        deletedCategory: deletedCategory
    };
};

