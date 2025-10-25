function permission(permission) {
  return (req, res, next) => {
    try {
      if (!req.apiKey?.permissions.includes(permission)) {
        return next(new ForbiddenError("Permission not found"));
      }
      const exists = req.apiKey.permissions.find((p) => p === permission);
      if (!exists) {
        return next(new ForbiddenError("Permission not found"));
      }
      next();
    } catch (error) {
      return next(error);
    }
  };
}

export default permission;
