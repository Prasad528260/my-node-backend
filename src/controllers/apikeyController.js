import { ApiKeyModel } from "../models/ApiKeyModels.js";

export async function findByKey(key) {
    return await ApiKeyModel.findOne({key,status:true})
}
