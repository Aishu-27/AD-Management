const ldap = require("ldapjs");
const config = require("../config/adConfig");

function authenticate(username, password) {
  return new Promise((resolve, reject) => {
    const client = ldap.createClient({
      url: config.url,
    });

    client.bind(username, password, (err) => {
  if (err) {
    if (err.name === "InvalidCredentialsError") {
      console.log("Invalid Username or Password");
    } else {
      console.error("LDAP Error:", err);
    }

    client.unbind();
    return reject(err);
  }

  console.log("LDAP Authentication Successful");
  client.unbind();
  resolve(true);
});
  });
}

module.exports = {
  authenticate,
};