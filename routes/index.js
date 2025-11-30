var express = require('express');
var router = express.Router();

/* Home Page */
router.get('/', function(req, res) {
  res.render('index', { title: 'Home Page' });
});

/* Individual Pages */
router.get('/pratik', function(req, res) {
  res.render('pratik', { title: 'Pratik' });
});

router.get('/biplov', function(req, res) {
  res.render('biplov', { title: 'Biplov' });
});

router.get('/pawan', function(req, res) {
  res.render('pawan', { title: 'Pawan' });
});

router.get('/ashish', function(req, res) {
  res.render('ashish', { title: 'Ashish' });
});

module.exports = router;
