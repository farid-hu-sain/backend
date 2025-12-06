import express, { type Application, type NextFunction, type Request, type Response } from "express";
import morgan from "morgan";
import helmet from "helmet";
import cors from 'cors'
import { successResponse } from "./utils/response";
import { errorHandler } from "./middlewares/error.handler";
import bookRouter from "./routes/book.route"
import categoryRouter from "./routes/category.route"

const app: Application = express()

app.use(helmet())
app.use(cors())
app.use(morgan('dev'))
app.use(express.json())

app.use ((req: Request, res: Response, next: NextFunction) => {
    console.log(`Request masuk: ${req.method}: ${req.path}`);
    req.startTime = Date.now()
    next()
})

app.use ((req: Request, _res: Response, next: NextFunction ) => {
  console.log(`Request masuk: ${req.method} ${req.path}`);
  req.startTime = Date.now()
  next()
})

app.use(( req: Request, res: Response, next: NextFunction) => {
  const apiKey = req.headers['x-api-key']
    if (!apiKey) {
      return res.status(401).json({
          succes: false,
          message: 'header x-api harap diisi untik akses API'
      })
    }

    if (apiKey !== 'katasandi123'){
      return res.status(401).json({
        succes: false,
        message: 'API KEy tidak valid'
      })
    }

    next()
})

app.get('/', (_req: Request, res: Response) => {
    successResponse (
      res,
      "selamat datang di API perpustakaan",
    {   hari : 3,
        status: 'server Hidup',
    },
  )
})

app.use('/api/books', bookRouter)
app.use('/api/categories', categoryRouter) 

app.get(/.*/, (req: Request, res: Response) => {
 throw new Error(`Route ${req.originalUrl} tidak ada di API e-commrece`)
})

app.use(errorHandler)

export default app