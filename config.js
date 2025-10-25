import dotenv from "dotenv"

dotenv.config()

export const environment = process.env.NODE_ENV
export const port = process.env.PORT || 8080

export const db = {
  name: process.env.DB_NAME || "",
  host: process.env.DB_HOST || "",
  port: process.env.DB_PORT || 27107,
  user: process.env.DB_USER || "prasadsubhedar5460_db_user",
  password: process.env.DB_USER_PWD || "V5RvnarQDwtYDwHF",
}

export const corsUrl = process.env.CORS_URL
export const tokenInfo = {
    accessTokenValidity: process.env.ACCESS_TOKEN_VALIDITY || "1d",
    refreshTokenValidity: process.env.REFRESH_TOKEN_VALIDITY || "7d",
    issuer: process.env.ISSUER || "",
    audience: process.env.AUDIENCE || "",
    secret: process.env.SECRET || "123",
    algorithm: process.env.ALGORITHM || "HS256",
}

export const redis={
  host:process.env.REDIS_HOST,
  port:process.env.REDIS_PORT,
  password:process.env.REDIS_PASSWORD,
}
export const caching = {
    contentCacheDuration: process.env.CONTENT_CACHE_DURATION || "1d",
}
