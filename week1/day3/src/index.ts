import express, {  type Application, type Request, type Response } from "express";
import dotenv from 'dotenv'


dotenv.config()

const app: Application = express()
const HOST = process.env.HOST
const PORT = process.env.PORT

app.use(express.json())

let user = [
    { id: 1, nama: "Johan karbit", asal: "bekasi", pekerjaan: "admin FB", umur: 28 },
    { id: 2, nama: "Farhan kebab", asal: "ngawi", pekerjaan: "penjual kebab", umur: 30 },
    { id: 3, nama: "Rico mandalika", asal: "lombok", pekerjaan: "pembalap F1", umur: 21 }
];

// soal 1
app.get('/', (_req: Request, res: Response) => {
    res.json({
        message: "Selamat datang di web lamaran pekerjaan kami",
        Status: "server hidup"
    })
})

// soal 2
app.get('/api/user', (_req: Request, res: Response) => {
    res.json({
        status: true,
        jumlah: user.length,
        data: user
    })
})


// soal 3
app.get('/api/user/:id', ( req: Request, res: Response ) => {
    if (!req.params.id) {
        res.json({
            status: false,
            message: "parameter tidak tersedia"
        })
        return
    }
    const id = parseInt(req.params.id!)
    const product = user.find(p => p.id === id)

    if (!product) {
        res.json({
            status: false,
            message: "data user tidak ditemukan"
        })
    }
    res.json({
        status: true,
        data:product
    })
})

// soal 4
app.get ('/api/search', (req: Request, res: Response) => {
    const { name, max_age, min_age } = req.query

    let result = user

    if(name) {
        result = result.filter(p => 
            p.nama.toLowerCase().includes((name as string).toLowerCase())
        )
    }

    if (max_age) {
        result = result.filter(p => p.umur <= Number(max_age))
    }

    if (min_age) {
        result = result.filter(p => p.umur >= Number(min_age))
    }
    res.json({
        succes: true,
        filtered_result: result
    })

})

// soal 5
app.post('/api/user' ,(req: Request, res: Response) =>{ 
    const { nama, asal, pekerjaan, umur  } = req.body

    const newUser ={
        id: user.length +1,
        asal,
        nama,
        pekerjaan,
        umur,
    }
    user.push(newUser)

    res.status(201).json({
        succes: true,
        message: 'data user berhasil ditambahkan',
        data: newUser
    })
})



// soal 6
app.put('/api/products/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id!)
    const index = user.findIndex(p => p.id === id)

    if (index === -1) {
        return res.status(404).json({ succes:false, message: 'produk tidak ada' })
    }
    user[index] = { ...user[index], ...req.body }

    res.json({
        succes: true,
        message: 'data user telah di update',
        data: user[index]
    })
})

// soal 7
app.delete('/api/products/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id!)
    const index = user.findIndex (p => p.id === id )

    if (index === -1) {
        return res.status(404).json({ succes: false, message: 'product tidak ada'})
    }

    const deleted = user.splice(index, 1)

    res.json ({
        succes: true,
        message: "data user berhasil dihapus",
        data: deleted[0]
    })
})




app.listen(PORT, () => {
    console.log(`Server running at ${HOST}: ${PORT}`);
})