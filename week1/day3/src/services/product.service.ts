import type { Product} from "../generated/client"
import { getPrisma } from "../prisma";

const prisma = getPrisma()

export const getAllProduct = async () : Promise<{Product:Product[], total: number } > => {
    const product = await prisma.product.findMany({
      where:{ deletedAt: null }
    })
    const total = product.length
    

    return { Product : product , total}
}

export const getProductById = async (id: string) => { const numId = parseInt(id); 

const product = await prisma.product.findUnique({
  where: {id : numId,
          deletedAt: null
  }
})

    if (!product) {
     throw new Error ('Product tidak ditemukan')
    }

return product
}

export const searchProduct = async (name? : string,) => {
    const allUsers = await prisma.product.findMany({
      where: {deletedAt: null}
    })
    
    let result = allUsers
      if (name) {
        result = result.filter(p => 
          p.name.toLowerCase().includes((name as string).toLowerCase())
        );
      }

    return result
}

export const createProduct = async (data: {name: string, description: string, price: number, stock: number, image: string}) : Promise<Product> => {
      return await prisma.product.create({ data:{
        name: data.name,
        description: data.description,
        price: data.price,
        stock: data.stock,
        image: data.image},
       })
}

export const updateProduct = async (id: string, data : Partial<Product>) => {
    await getProductById(id)

    const numid = parseInt(id);

    return prisma.product.update({
      where: { id: numid},
      data : {
        ...data,
        deletedAt: null
      }
    })
}

export const deleteProduct = async (id: string) => {
    const numid = parseInt(id);

    return await prisma.product.update({
        where: {id: numid}, 
        data: { deletedAt: null }
    })
}