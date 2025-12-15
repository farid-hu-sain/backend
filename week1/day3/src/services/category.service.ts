
import type { Category } from '../generated/client';
import { getPrisma } from '../prisma';

const prisma = getPrisma()

// Get All Categories
export const getAllCategories = async () : Promise<{Category:Category[], total: number}> => {
const category = await prisma.category.findMany({
    where : {deletedAt : null}
}) 
    const total = category.length

    return { Category: category, total}
};

// Get Category by ID
export const getCategoryById = async (id: string) => { 
    const numId = parseInt(id)

    return await prisma.category.findUnique({
        where: { 
            id: numId,
            deletedAt: null }
    })
};


export const createCategory = async (name: string, age: number = 0) => {
    const isExist = await prisma.category.findUnique({ where: { name } });
    if (isExist) throw new Error("Nama kategori sudah ada");
    
    return await prisma.category.create({ data: { name, age } });
};


export const searchCategory = async (name? : string) => {
    const allCategory = await prisma.category.findMany({
        where: {deletedAt: null}
    })
    let result = allCategory
    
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
        where: {id: numId,
            deletedAt: null
        }
    })

};


