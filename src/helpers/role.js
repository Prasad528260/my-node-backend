export default (...roleCodes) => {
    return (req, res, next) => {
        req.currentRoleCodes = roleCodes;
        next();
    };
};