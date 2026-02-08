const { USER_ROLES } = require("../constants");

const permissions = new Map([
    ['/api/users/admin', [USER_ROLES.ADMIN]],
    ['/api/users/manager',[USER_ROLES.MANAGER]],
    ['/api/users/users',[]] // accessible by all roles
  ]);

module.exports = permissions;