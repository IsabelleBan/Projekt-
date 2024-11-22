var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// Lägg till Better SQLite3 för att arbeta med databasen
var db = require('better-sqlite3')('db/freakyfashion.db');

var indexRouter = require('./routes/index');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
console.log('Static files served from:', path.join(__dirname, 'public'));


app.use('/', indexRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// Felsökning: logga felet innan vi renderar error-vyn
app.use((err, req, res, next) => {
  console.error('Fel vid servern:', err);  // Logga detaljer om felet
  res.status(err.status || 500);
  res.render('error', {
    message: err.message,
    error: err
  });
});




module.exports = app;
