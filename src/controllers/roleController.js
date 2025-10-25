import { InternalServerError } from "../core/CustomError"
import RoleModel from "../models/roleModel"
async function getRole(role){
    try {
        const userRole = await RoleModel.findOne({code:role,status:true})
        if(!userRole){
            throw new InternalServerError("Role not found")
        }
        return userRole._id
    } catch (error) {
        throw new InternalServerError("Role not found")
    }
}
