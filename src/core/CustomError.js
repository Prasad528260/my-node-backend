import {ApiError,errorType} from "./ApiError.js"

export class InternalServerError extends ApiError{
    constructor(message="Internal Server Error"){
        super(errorType.INTERNAL_SERVER_ERROR,500,message)
    }
}
export class BadRequestError extends ApiError{
    constructor(message="Bad Request"){
        super(errorType.BAD_REQUEST_ERROR,400,message)
    }
}
export class UnauthorizedError extends ApiError{
    constructor(message="Unauthorized"){
        super(errorType.UNAUTHORIZED_ERROR,401,message)
    }
}
export class NotFoundError extends ApiError{
    constructor(message="Not Found"){
        super(errorType.NOT_FOUND_ERROR,404,message)
    }
}
export class ForbiddenError extends ApiError{
    constructor(message="Forbidden"){
        super(errorType.FORBIDDEN_ERROR,403,message)
    }
}
export class TokenExpiredError extends ApiError{
    constructor(message="Token Expired"){
        super(errorType.TOKEN_EXPIRED_ERROR,401,message)
    }
}
export class BadTokenError extends ApiError{
    constructor(message="Bad Token"){
        super(errorType.BAD_TOKEN_ERROR,401,message)
    }
}
export class AccessTokenError extends ApiError{
    constructor(message="Access Token"){
        super(errorType.ACCESS_TOKEN_ERROR,401,message)
    }
}
