import { apiKeySchema } from "./schema.js";
import validateRequest from "../helpers/validator.js";
import { ValidationSource } from "../helpers/validator.js";
import {ForbiddenError} from '../core/CustomError.js'
import { findByKey } from "../controllers/apikeyController.js";
import { Header } from "./utils.js";
import express from "express";


const router = express.Router();

export default router.use(
    validateRequest(apiKeySchema,ValidationSource.HEADER),
    async(req,res,next) => {
        const key = req.headers[Header.API_KEY]?.toString();
        if(!key){
            return next(new ForbiddenError())
        }
        const apiKey = await findByKey(key)
        if(!apiKey){
          return next(new ForbiddenError())
        }
        req.apiKey = apiKey
        return next()
    }
)
