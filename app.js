var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
const logger = require('morgan');
const adminAuth = require('./middlewares/admin-auth')
require('dotenv').config();

const authRouters = [
    { router: require('./routes/admin/articles'), path: '/admin/articles' },
    { router: require('./routes/admin/categories'), path: '/admin/categories' },
    { router: require('./routes/admin/settings'), path: '/admin/settings' },
    { router: require('./routes/admin/users'), path: '/admin/users' },
    { router: require('./routes/admin/courses'), path: '/admin/courses' },
    { router: require('./routes/admin/chapters'), path: '/admin/chapters' },
    /**前台 */
]
const unAuthRouters = [
    { router: require('./routes/admin/auth'), path: '/admin/auth' },
    /**前台 */
    { router: require('./routes/user/index'), path: '/user/index' },
    { router: require('./routes/user/categories'), path: '/user/categories' },
    { router: require('./routes/user/courses'), path: '/user/courses' },
    { router: require('./routes/user/chapters'), path: '/user/chapters' },
    { router: require('./routes/user/articles'), path: '/user/articles' },
    { router: require('./routes/user/settings'), path: '/user/settings' },
    { router: require('./routes/user/search'), path: '/user/search' },

]

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
authRouters.forEach(item => app.use(item.path, adminAuth, item.router))
unAuthRouters.forEach(item => app.use(item.path, item.router))

module.exports = app;