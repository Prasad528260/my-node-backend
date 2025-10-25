import express from "express";
import { validateTokenData } from "./utils.js";
import {encode,decode,validate} from "../core/jwt.js";
import User from "../models/userModel.js";
import mongoose from "mongoose";
import { BadRequestError } from "../core/CustomError.js";
import { InternalServerError } from "../core/CustomError.js";
import keyStoreModel from "../models/keyStoreModel.js";
const router = express.Router();

export default router.use((req,res,next)=>{
    
    async(req,res,next)=>{
        req.accessToken = req.cookies.accessToken
        try {
            const payload = await validate(req.accessToken,tokenInfo.secret)
            validateTokenData(payload)
            const user = await User.findById(new mongoose.Types.ObjectId(payload.sub))
            if (!user) {
                throw new BadRequestError("User not found")
            }
            req.user = user
            const keyStore = await keyStoreModel.findOne({client: req.user,primaryKey: payload.prm,status: true})
            if (!keyStore) {
                throw new BadRequestError("Key store not found")
            }
            req.keyStore = keyStore
            next()


        } catch (error) {
            throw new InternalServerError("Failed to authenticate user")
        }
    }
})