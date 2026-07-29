const config = {
  url: "ldap://172.30.6.6",
  baseDN: "dc=kgnext,dc=in",
  username: "appsupport@kgnext.in",
  password: `P@ssw0rd`,
  bindDN: "CN=appsupport,OU=Service Account,DC=kgnext,DC=in",
};

module.exports = config;