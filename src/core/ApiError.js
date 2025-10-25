export const errorType={
    UNAUTHORIZED_ERROR:"Unauthorized Error",
    NOT_FOUND_ERROR:"Not Found Error",
    INTERNAL_SERVER_ERROR:"Internal Server Error",
    BAD_REQUEST_ERROR:"Bad Request Error",
    FORBIDDEN_ERROR:"Forbidden Error",
    TOKEN_EXPIRED_ERROR:"Token Expired Error",
    BAD_TOKEN_ERROR:"Bad Token Error",
    ACCESS_TOKEN_ERROR:"Access Token Error",

}


export class ApiError extends Error{
    constructor(errorType,statusCode,message){
        super(message)
        this.statusCode = statusCode
        this.errorType = errorType
        Object.setPrototypeOf(this, new.target.prototype)
        Error.captureStackTrace(this,this.constructor)
    }
    static handle(error,res){
    res.status(error.statusCode || 500).json({
        errorType:error.errorType || errorType.INTERNAL_SERVER_ERROR,
        message:error.message || "Internal Server Error",
        
    })
    }
}