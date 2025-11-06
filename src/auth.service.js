const axios = require('axios');
const config = require("../config");

// function to get the access token
function getGithubAccessToken(code, done) {
  const url = 'https://github.com/login/oauth/access_token';
  const payload = {
    client_id: config.CLIENT_ID,
    client_secret: config.CLIENT_SECRET,
    code
  };
  const headers = { Accept: 'application/json' };
  axios
    .post(url, payload, { headers })
    .then((response) => {
      const token = response && response.data && response.data.access_token;
      done(null, token);
    })
    .catch((err) => done(err));
}


// Function to get the user profile for the token provided
function getAccessTokenOfUser(token, done) {
  // Github APIs are authenticated and we have to share the token in headers
  // The token is same as what we recieved in the previous step
  const url = 'https://api.github.com/user';
  const headers = {
    Authorization: `token ${token}`,
    'User-Agent': 'oauth-app',
    Accept: 'application/json'
  };
  axios
    .get(url, { headers })
    .then((response) => done(null, response.data))
    .catch((err) => done(err));
}

module.exports = {
  getGithubAccessToken,
  getAccessTokenOfUser
}



