import { InternalServerError } from "../core/CustomError.js"
import jwt,{decode as jwtDecode} from "jsonwebtoken"
import {TokenExpiredError,BadRequestError} from "../core/CustomError.js"
export class JwtPayload {
    
    constructor() {
       this.iss = issuer
       this.aud = audience
       this.sub = subject
       this.iat = Math.floor(Date.now() / 1000)
       this.exp =this.iat + validity
       this.prm = param
    }
}
function encode (payload,secret) {
    if (!secret) {
        throw new InternalServerError("Secret is required")
    }
    const options = {
        algorithm: "HS256",
        expiresIn: "1d",
    }
    try {
        const token =  jwt.sign({...payload},secret,options)
        return token 
    } catch (error) {
        throw new InternalServerError("Failed to generate token")
    }
}

function decode(token) {
    try {
        const decoded =  jwtDecode(token)
        return decoded
    } catch (error) {
        throw new InternalServerError("Failed to verify token")
    }
}
async function validate(token,secret) {
    try {
        const decoded = await jwt.verify(token,secret,(err,decoded)=>{
            if (err) {
                if (err.name === "TokenExpiredError") {
                    throw new TokenExpiredError("Invalid token")
                }
                throw new BadRequestError("Failed to verify token")
            }
            return decoded
        })
        return decoded
    } catch (error) {
        throw new InternalServerError("Failed to verify token")
    }
}
export  {
    encode,
    decode,
    validate
}