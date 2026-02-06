"use strict";
exports.sanitizeUser = (user) => {
    const { password, ...safeUser } = user.toJSON();
    return safeUser;
};
//# sourceMappingURL=sanitize.js.map