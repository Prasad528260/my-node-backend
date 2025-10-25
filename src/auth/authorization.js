import express from "express";
import asyncHandler from "express-async-handler";
import {ForbiddenError} from "../core/CustomError.js";
import RoleModel from "../models/roleModel.js";
const router = express.Router();

router.use(
   asyncHandler(async(req,res,next)=>{
        if(!req.user || !req.user.roles || !req.currentRoleCodes){
            throw new ForbiddenError("Permission denied");
        }
        const roles = await RoleModel.find({
            code:{$in: req.currentRoleCodes},
            status: true
        })
        if(!roles || roles.length === 0){
            throw new ForbiddenError("Permission denied");
        }
        let isAuthorized = false;
        const roleIds = roles.map(role=>role._id.toString())
        for (const userRole of req.user.roles){
            if(isAuthorized){
                break;
            }
            if(roleIds.includes(userRole._id.toString())){
                isAuthorized = true;
                break;
            }
        }
        if(!isAuthorized){
            throw new ForbiddenError("Permission denied");
        }
       return next();
    })
);
export { router as authorization }