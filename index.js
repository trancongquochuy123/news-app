const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const bodyParser = require('body-parser');
const flash = require('express-flash');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const multer = require('multer');
const favicon = require('serve-favicon');
const moment  = require('moment')

require('dotenv').config();

const database = require('./config/database.js');
const systemConfig = require('./config/system.js');

const route = require('./routes/client/index.route');
const routeAdmin = require('./routes/admin/index.route');

database.connect();

const app = express();

// Favicon (nếu file tồn tại)
app.use(favicon(path.join(__dirname, 'public', 'images', 'favicon.ico')));

const port = process.env.PORT || 3000;

// Express Flash, Cookie Parser, Session
app.use(cookieParser(process.env.COOKIE_SECRET || 'default_cookie_secret'));
app.use(session({
    secret: process.env.SESSION_SECRET || 'keyboard_cat_secret',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 } // 1 hour
}));
app.use(flash());

app.set('views', `${__dirname}/views`);
app.set('view engine', 'pug');


// Tinymce (nếu dùng)
app.use('/tinymce', express.static(path.join(__dirname, 'node_modules', 'tinymce')));

// Body Parser (IMPORTANT: bodyParser before methodOverride)
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));
app.use(bodyParser.json({ limit: '10mb' }));

// methodOverride: dùng query ?_method=PUT or hidden input _method in body
app.use(methodOverride('_method'));

// Public + uploads
app.use(express.static(path.join(__dirname, 'public')));
// Serve uploads (nếu bạn lưu file trong public/uploads)
app.use('/uploads', express.static(path.join(__dirname, 'public', 'uploads')));

// Multer (nếu bạn cần dùng ở các route trực tiếp)
const upload = multer({ dest: path.join(__dirname, 'public', 'uploads') });

// App Locals variables
app.locals.prefixAdmin = systemConfig.prefixAdmin;
app.locals.TINYMCE_API_KEY = process.env.TINYMCE_API_KEY;
app.locals.moment = moment;

// Routes
route(app);
routeAdmin(app);


// Start
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
