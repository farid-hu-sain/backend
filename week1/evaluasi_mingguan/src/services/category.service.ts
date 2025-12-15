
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


export const createCategory = async (data: {nama: string, deskripsi: string }) : Promise<Category> => {
      return await prisma.category.create({ data:{
        nama: data.nama,
        deskripsi: data.deskripsi,
        deletedAt: new Date() },
        
       })
}


export const searchCategory = async (nama? : string) => {
    const allUsers = await prisma.category.findMany({
        where: {deletedAt: null}
    })
    let result = allUsers
    
      if (nama) {
        result = result.filter(p => 
          p.nama.toLowerCase().includes((nama as string).toLowerCase())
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


