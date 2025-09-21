const dashboardRoutes = require('./dashboard.route');
const newRoutes = require('./new.route');
const systemConfig = require('../../config/system');

module.exports = (app) => {
    const PATH_ADMIN = systemConfig.prefixAdmin;

    app.use(
        PATH_ADMIN + '/',
        dashboardRoutes
    );

    app.use(
        PATH_ADMIN + '/news',
        newRoutes
    );
}
