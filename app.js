var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

const adminRouter = require('./routes/admin/articles')
const categoryRouter = require('./routes/admin/categories')
const settingsRouter = require('./routes/admin/settings')
const usersRouter = require('./routes/admin/users')
const adminCoursesRouter = require('./routes/admin/courses');
const chapterCoursesRouter = require('./routes/admin/chapters');
var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/admin/articles', adminRouter)
app.use('/admin/categories', categoryRouter)
app.use('/admin/settings', settingsRouter)
app.use('/admin/users', usersRouter)
app.use('/admin/courses', adminCoursesRouter);
app.use('/admin/chapters', chapterCoursesRouter);
module.exports = app;