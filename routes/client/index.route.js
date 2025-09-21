const homeRoutes = require('./home.route.js');
const searchRoutes = require('./search.route.js');

module.exports = (app) => {
    app.use('/', homeRoutes);
    
    app.use('/search', searchRoutes);
}