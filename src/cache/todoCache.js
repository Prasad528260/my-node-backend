import { getUserTodoKey } from "./keys.js";
import { caching } from "../../config.js";
import { getJson, setJson } from "./query.js";
import cache from "./index.js";

async function saveUserTodos(userId,todos){
    const key = getUserTodoKey(userId);
    return setJson(key,todos,new Date(Date.now() + Number(caching.contentCacheDuration)));
}

async function getUserTodos(userId){
    const key = getUserTodoKey(userId);
    return getJson(key);
}

async function invalidateUserTodos(userId){
    const key = getUserTodoKey(userId);
    return await cache.del(key);
}
export  {
    saveUserTodos,
    getUserTodos,
    invalidateUserTodos
}