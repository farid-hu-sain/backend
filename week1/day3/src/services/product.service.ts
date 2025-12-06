import { users } from "../models/product.model";

export const getAllUsers = () => {
    return { users: users, total: users.length }
}

export const getUserById = (id: string) => { const numId = parseInt(id); 

const user = users.find(p => p.id === numId);

    if (!user) {
     throw new Error ('User tidak ditemukan')
    }

return user
}

export const searchUser = (name? : string, min_age? : string, max_age? : string) => {
    let result = users;
    
      if (name) {
        result = result.filter(p => 
          p.nama.toLowerCase().includes((name as string).toLowerCase())
        );
      }
    
      if (max_age) {
        result = result.filter(p => p.umur <= Number(max_age));
      }
    
      if (min_age) {
        result = result.filter(p => p.umur >= Number (min_age))
      }
    return result
}

export const createUser =  (nama: string, asal: string, pekerjaan: string, umur: number) => {
    const newUser  ={
        id: users.length + 1,
        nama,
        asal,
        pekerjaan,
        umur
    }
    
      users.push(newUser);

      return users
}

export const updateUser = (id: string, data : any) => {
    const numid = parseInt(id);
      const index = users.findIndex(p => p.id === numid);
    
      if (index === -1) {
        throw new Error ('user tidak ditemukan')
      }
      users[index] = { ...users[index], ...data }

      return users[index]
}

export const deleteUser = (id: string) => {
    const numid = parseInt(id);
  const index = users.findIndex(p => p.id === numid)

  if (index === -1) {
     throw new Error('user tidak ditemukan')
  }

  const deleted = users.splice(index, 1);

  return deleted
}