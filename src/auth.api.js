const express = require('express');
const config = require("../config");
const router = express.Router();
const oauthCtrl = require("./auth.controller");

// redirects the login to consent authorization screen from github
router.get('/login', (req, res) => {
  const base = 'https://github.com/login/oauth/authorize';
  const redirectUri = `${req.protocol}://${req.get('host')}/oauth/callback`;
  const authorizeUrl = `${base}?client_id=${encodeURIComponent(config.CLIENT_ID)}&redirect_uri=${encodeURIComponent(redirectUri)}`;
  res.redirect(authorizeUrl);
});


// Callback url to which github oauth code is sent 
router.get('/callback', (req, res) => {
  const code = req.query.code;
  if (!code) {
    return res.status(401).send('Unauthorized');
  }

  oauthCtrl.oauthProcessor(code, (err, token) => {
    if (err || !token) {
      return res.status(401).send('Unauthorized');
    }

    // Return the token in cookie
    // Data should be sent either in cookie or in session storage
    res.cookie('gh_token', token, { httpOnly: true });
    return res.redirect(`/?token=${encodeURIComponent(token)}`);
  });
});

module.exports = router;