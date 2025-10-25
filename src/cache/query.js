import cache from "./index.js";

export async function setJson (key, value,expireAt= null) {
    try {
        const json = JSON.stringify(value);
        const ttlMillis = expireAt.getTime() - Date.now();
        if(expireAt){
           return await cache.set(key, json,"PX",ttlMillis);
        }else{
            return await cache.set(key, json);
        }
    } catch (error) {
        console.log(error);
    }
}
export async function getJson(key){
    try {
        const type = await cache.type(key);
        if(type !== "string"){
            return null;
        }
        const json = await cache.get(key);
        if(!json){
            return null;
        }
        return JSON.parse(json);
    } catch (error) {
        console.log(error);
    }
}