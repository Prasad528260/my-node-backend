export const dynamicKey = {
    USER_TODOS: 'USER_TODOS'
}
function getDynamicKey(key,userId){
    return `${key}:${userId}`;
}
export function getUserTodoKey(userId){
    return getDynamicKey(dynamicKey.USER_TODOS,userId);
}