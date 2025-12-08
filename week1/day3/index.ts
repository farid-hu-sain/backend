import express, {  type Application, type NextFunction, type Request, type Response } from "express";
import dotenv from 'dotenv'
import morgan from "morgan";
import helmet from "helmet";
import cors from "cors"
import { body, param, query, validationResult, type ValidationChain} from "express-validator"


dotenv.config()

const app: Application = express()
const HOST = process.env.HOST
const PORT = process.env.PORT


interface CustomRequest extends Request {
    startTime? : number
}

app.use(helmet())
app.use(cors())
app.use(morgan('dev'))
app.use(express.json())

app.use ((req: CustomRequest, res: Response, next: NextFunction) => {
    console.log(`Request masuk: ${req.method} ${req.path}`);
    req.startTime = Date.now()
    next()
})

app.use(( req: Request, res: Response, next: NextFunction) => {
    const apiKey = req.headers['x-api-key']
    if (!apiKey) {
       throw new Error("header x-api harap diisi untuk akses API")
    }

    if (apiKey !== 'katasandi123') {
        throw new Error("API Key tidak valid")
    }
    next()
})

app.get('/', (req: CustomRequest, res: Response) => {
  const waktuProses = Date.now() - (req.startTime || Date.now());
  successResponse(res, 'Selamat datang di e-commerce', {
    message: 'Selamat datang di e-commerce',
    hari: 4,
    status: 'server nyala',
    waktuProses: `${waktuProses} ms`
  }, null, 200)
})


let user = [
    { id: 1, nama: "Johan karbit", asal: "bekasi", pekerjaan: "admin FB", umur: 28 },
    { id: 2, nama: "Farhan kebab", asal: "ngawi", pekerjaan: "penjual kebab", umur: 30 },
    { id: 3, nama: "Rico mandalika", asal: "lombok", pekerjaan: "pembalap F1", umur: 21 }
];

interface ApiResponse {
    success: boolean
    message: string
    data?: unknown
    pagination?: {
        page: number
        limit: number
        total: number
    }
    errors?: Array<{
        field: string
        message: string
    }> | { stack?: string}
}

const successResponse = (
  res: Response,
  message: string,
  data: unknown | null,
  pagination: { page: number; limit: number; total: number } | null = null,
  statusCode: number = 200
) => {
  const response: ApiResponse = {
    success: true,
    message,
  };

  if (data !== null) response.data = data
  if (pagination) response.pagination = pagination

  return res.status(statusCode).json(response)
}


const errorResponse = (
  res: Response,
  message: string,
  statusCode: number = 400,
  errors: Array<{ field: string; message: string }> | { stack?: string } | null = null
) => {
  const response: ApiResponse = {
    success: false,
    message,
  };

  if (errors) response.errors = errors;

  return res.status(statusCode).json(response);
};

const validate = (validations: ValidationChain[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    await Promise.all(validations.map(validation => validation.run(req)));

    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }

    const errorList = errors.array().map(err => ({
      field: err.type === 'field' ? err.path : 'unknown',
      message: err.msg
    }));

    return errorResponse(res, 'Validasi gagal', 400, errorList);
  };
};

const createProductValidation = [
  body('nama')
    .trim()
    .notEmpty().withMessage('Nama User wajib diisi')
    .isLength({ min: 3 }).withMessage('Nama User minimal 3 karakter'),
  
  body('asal')
    .trim()
    .notEmpty().withMessage('Deskripsi wajib diisi'),
  
  body('pekerjaan')
    .trim()
    .notEmpty().withMessage('Pekerjaan wajib diisi'),

  body('umur')
    .isNumeric().withMessage('Umur harus angka')
    .custom(value => value > 0).withMessage('umur harus lebih dari 0'),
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
        throw new Error ('parameter tidak tersedia')
    }
    const id = parseInt(req.params.id!)
    const product = user.find(p => p.id === id)

    if (!product) {
        throw new Error ('User tidak ditemukan')
    }
    res.json({
        status: true,
        data:product
    })
})

// soal 4
app.get ('/api/search', validate(createProductValidation) , (req: Request, res: Response) => {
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
app.post('/api/user', validate(createProductValidation) ,(req: Request, res: Response) =>{ 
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
        success: true,
        message: 'data user berhasil ditambahkan',
        data: newUser
    })
})



// soal 6
app.put('/api/user/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id!)
    const index = user.findIndex(p => p.id === id)

    if (index === -1) {
        throw new Error("Produk tidak ada");

    }
    user[index] = { ...user[index], ...req.body }

    res.json({
        success: true,
        message: 'data user telah di update',
        data: user[index]
    })
})

// soal 7
app.delete('/api/user/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id!)
    const index = user.findIndex (p => p.id === id )

    if (index === -1) {
       throw new Error('user tidak ada')
    }

    const deleted = user.splice(index, 1)

    res.json ({
        success: true,
        message: "data user berhasil dihapus",
        data: deleted[0]
    })
})



const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

app.get('/api/async', asyncHandler( async (_req: Request, res: Response, ) => {
  await new Promise (resolve => setTimeout(resolve, 100))
  successResponse(res, "Async berhasil", null)
}))

app.get(/.*/, (req, res) => {
  throw new Error(`Route ${req.originalUrl} tidak ada di API e-commrece`)
});





app.use((err: Error, _req: Request, res: Response, next : NextFunction) => {
  console.error('ERROR:', err.message);

  const statusCode = err.message.includes('tidak ditemukan') ? 404 :400

  errorResponse (
    res,
    err.message || 'terjadi kesalahan',
    statusCode,
    process.env.NODE_ENV === 'development' ? { stack: err.stack } as { stack? : string } : null
  )
})




app.listen(PORT, () => {
  console.log(`Server E-Commerce HARI 4 jalan di http://localhost:${PORT}`);
  console.log(`Jangan lupa kirim header: X-API-Key: secret-api-key-123`);
});