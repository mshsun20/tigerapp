Tiger-App Keycloak Login Theme
==============================

Theme path:
  keycloak/themes/tigerapp/login/

Assets copied from tigerapp.zip:
  frontend/src/assets/images/login-wall.png
  frontend/src/assets/logos/company-logo.png

Install on the Keycloak host (adjust repo path if needed):
  sudo mkdir -p /opt/keycloak/keycloak-26.8.2/themes/tigerapp
  sudo cp -a /opt/tigerapp-prd/keycloak/themes/tigerapp/. /opt/keycloak/keycloak-26.8.2/themes/tigerapp/
  sudo chown -R keycloak:keycloak /opt/keycloak/keycloak-26.8.2/themes/tigerapp
  sudo systemctl restart keycloak

Then in Keycloak Admin Console:
  Realm settings -> Themes -> Login theme -> tigerapp -> Save

Notes:
- This theme changes the Keycloak-hosted login presentation only. It does not change OIDC, PKCE, callback URLs, BFF sessions, cookies, or logout behavior.
- The form posts directly to Keycloak's generated loginAction; do not replace it with a custom API.
- The password is deliberately not limited to four digits. Keycloak users may have stronger passwords; this keeps the original visual field layout without weakening credential policy.
- To display Forgot Password, enable Reset Password in the realm's Login settings.
- If realm Remember Me is enabled, the native Keycloak checkbox is used. Otherwise a localStorage-only remembered User ID checkbox is displayed; it stores only the username, never a password or token.
- Keep the existing master realm admin theme unchanged. Select tigerapp only in the SHYAMGROUP realm.
