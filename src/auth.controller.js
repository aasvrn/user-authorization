const oauthService = require("./auth.service");


// Controller code which orchestrates the overall process
// It calls the service functions where the business logic is present
function oauthProcessor(code, done) {
  /**
   * 
   * Get the access token for the logged in user
   * 
   */
  oauthService.getGithubAccessToken(code, (err, token) => {
    if (err || !token) return done(err || new Error('No token'));
    // Optional: fetch user profile to verify token
    // oauthService.getAccessTokenOfUser(token, (profileErr, user) => {
    //   if (profileErr) return done(profileErr);
    //   return done(null, token);
    // });
    return done(null, token);
  });
}

module.exports = {
  oauthProcessor
};