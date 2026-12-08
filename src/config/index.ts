import dotenv from 'dotenv'
import path from 'path';

dotenv.config({
    path: path.join(process.cwd(), '.env')
})

const config = {
  port: process.env.PORT,
  connection_string: process.env.DATABASE_URL as string,
  JWT_SECRET: process.env.JWT_SECRET as string,
  REFRESH_SECRET : process.env.JWT_REFRESH_SECRET as string,
} as const;

export default config

