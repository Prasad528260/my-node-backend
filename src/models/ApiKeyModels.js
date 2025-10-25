import { Schema } from "mongoose";
import { model } from "mongoose";

export const Permission = Object.freeze({
    GENERAL: "GENERAL",
    
});
const schema = new Schema({
    key :{
        type : String,
        required:true,
        unique : true,
        maxLength: 1024,
        trim:true
    },
    version :{
        type : Number,
        required:true,
        min : 1,
        max :100
    },
    permissions:{
        type:[{
            type:String,
            required:true,
            enum:Object.values(Permission)
        }],
        required:true
    },
    status: {
        type: Boolean,
        required :true,
        default:true
    }
},
{
    timestamps:true,
    versionKey:false
})
schema.index({key:1,status:1})
export const ApiKeyModel = model("Apikeys",schema)