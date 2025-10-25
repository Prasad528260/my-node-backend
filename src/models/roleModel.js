import {Schema,model} from "mongoose"
export const RoleCode={
    ADMIN:"ADMIN",
    USER:"USER"
}

export const DOCUMENT_NAME="Role"
export const COLLECTION_NAME="roles"

const schema = new Schema({
    code:{
        type:String,
        required:true,
        enum:[RoleCode]
    },
    status:{
        type:Boolean,
        required:true,
       
    }
},{timestamps:true,versionKey:false})

schema.index({code:1},{status:1})

export default model(DOCUMENT_NAME,schema,COLLECTION_NAME)
