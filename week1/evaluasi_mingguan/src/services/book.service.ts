import { books } from "../models/book.model";

// get all
export const getAllBooks = () => {
    return {books: books, total: books.length}
}

// get user by Id
export const getBooksById = (id: string) => { const numId = parseInt(id); 
const book = books.find(p => p.id === numId);

    if (!book) {
     throw new Error ('buku tidak ditemukan')
    }

return book
}

// search book
export const searchBook = (judul?: string, penulis?: string, penerbit?: string ) => {
    let result = books

    if (judul) {
        result = result.filter(p => 
          p.judul.toLowerCase().includes((judul as string).toLowerCase())
        );
      }
    if (penulis) {
        result = result.filter(p => 
          p.penulis.toLowerCase().includes((penulis as string).toLowerCase())
        );
      }
    if (penerbit) {
        result = result.filter(p => 
          p.penerbit.toLowerCase().includes((penerbit as string).toLowerCase())
        );
      }
    return result
}

// create book
export const createBook = (judul: string, penulis: string, penerbit : string) =>{
    const newBook = {
        id: books.length + 1,
        judul,
        penulis,
        penerbit,
    }
    books.push(newBook)
    return books
}

// update book
export const updateBook = (id: string, data: any) => {
    const numId = parseInt(id)
    const index = books.findIndex(p => p.id === numId)

    if(index === -1) {
        throw new Error ('buku tidak ditemukan')
    }
    books[index] = {...books[index], ...data}
    return books[index]
}

export const deleteUser = (id: string) => {
    const numid = parseInt(id);
  const index = books.findIndex(p => p.id === numid)

  if (index === -1) {
     throw new Error('user tidak ditemukan')
  }

  const deleted = books.splice(index, 1);

  return deleted
}