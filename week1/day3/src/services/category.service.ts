
import { getPrisma } from '../prisma';

const prisma = getPrisma()

// Get All Categories
export const getAllCategories = async () => {
    return await prisma.category.findMany()
};

// Get Category by ID
export const getCategoryById = async (id: string) => { 
    const numId = parseInt(id)

    return await prisma.category.findUnique({
        where: { id: numId}
    })
};


export const createCategory = async (name: string, age: number = 0) => {
    const isExist = await prisma.category.findUnique({ where: { name } });
    if (isExist) throw new Error("Nama kategori sudah ada");
    
    return await prisma.category.create({ data: { name, age } });
};


export const searchCategory = async (name? : string) => {
    const allUsers = await prisma.category.findMany()
    let result = allUsers
    
      if (name) {
        result = result.filter(p => 
          p.name.toLowerCase().includes((name as string).toLowerCase())
        );
      }   
    return result
}


export const deleteCategory = async (id: string) => {
    const numId = parseInt(id);

    return await prisma.category.delete({
        where: {id: numId}
    })

};


