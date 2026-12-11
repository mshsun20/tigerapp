<!DOCTYPE html>
<html lang="${(locale.currentLanguageTag!'en')?html}">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <title>Sign in | SEL Tiger App</title>
    <link rel="icon" href="${url.resourcesPath}/img/company-logo.png" />
    <link rel="stylesheet" href="${url.resourcesPath}/css/tigerapp.css" />
    <script defer src="${url.resourcesPath}/js/tigerapp.js"></script>
</head>
<body>
    <main class="ta-page">
        <div class="ta-background" aria-hidden="true">
            <img src="${url.resourcesPath}/img/login-wall.png" alt="" />
            <div class="ta-background-overlay"></div>
            <div class="ta-background-gradient"></div>
        </div>

        <div class="ta-content">
            <header class="ta-brand">
                <img src="${url.resourcesPath}/img/company-logo.png" alt="SEL Tiger" />
                <p>DIGITAL TIGER APP</p>
            </header>

            <section class="ta-card" aria-labelledby="ta-title">
                <div class="ta-card-heading">
                    <div class="ta-lock-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="4" y="10" width="16" height="11" rx="2"></rect>
                            <path d="M8 10V7a4 4 0 0 1 8 0v3"></path>
                            <path d="M12 14v3"></path>
                        </svg>
                    </div>
                    <h1 id="ta-title">Welcome Back</h1>
                    <p>Sign in to access your applications</p>
                </div>

                <#if message?has_content>
                    <div class="ta-message ta-message-${message.type?html}" role="alert" aria-live="polite">
                        ${message.summary}
                    </div>
                </#if>

                <form id="kc-form-login" class="ta-form" action="${url.loginAction}" method="post" novalidate>
                    <div class="ta-field">
                        <label for="username">User ID</label>
                        <input id="username" name="username" type="text"
                               value="${(login.username!'')?html}"
                               autocomplete="username" autofocus
                               placeholder="Enter your User ID"
                               aria-invalid="${(messagesPerField.existsError('username','password'))?string('true','false')}"
                               <#if usernameEditDisabled?? && usernameEditDisabled>disabled</#if> />
                    </div>

                    <div class="ta-field">
                        <label for="password">Password</label>
                        <div class="ta-password-wrap">
                            <input id="password" name="password" type="password"
                                   autocomplete="current-password"
                                   placeholder="Enter your password"
                                   aria-invalid="${(messagesPerField.existsError('username','password'))?string('true','false')}" />
                            <button class="ta-password-toggle" type="button" data-password-toggle aria-label="Show password" aria-pressed="false">
                                <svg class="ta-eye-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
                                <svg class="ta-eye-closed" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a15 15 0 0 1-3.1 3.8M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7c1.1 0 2.1-.2 3-.5"/></svg>
                            </button>
                        </div>
                    </div>

                    <div class="ta-options">
                        <#if realm.rememberMe && !(usernameEditDisabled?? && usernameEditDisabled)>
                            <label class="ta-remember">
                                <input id="rememberMe" name="rememberMe" type="checkbox" value="on" <#if login.rememberMe?? && login.rememberMe>checked</#if> />
                                <span>Remember User ID</span>
                            </label>
                        <#else>
                            <label class="ta-remember">
                                <input id="ta-remember-user" type="checkbox" />
                                <span>Remember User ID</span>
                            </label>
                        </#if>

                        <#if realm.resetPasswordAllowed>
                            <a class="ta-forgot" href="${url.loginResetCredentialsUrl}">Forgot Password?</a>
                        <#else>
                            <span class="ta-forgot-disabled" title="Contact your system administrator">Forgot Password?</span>
                        </#if>
                    </div>

                    <#if auth?has_content && auth.selectedCredential?has_content>
                        <input type="hidden" name="credentialId" value="${auth.selectedCredential}" />
                    </#if>

                    <button id="kc-login" name="login" type="submit" class="ta-submit">
                        <span class="ta-submit-label">Sign In</span>
                        <span class="ta-submit-loading" aria-hidden="true">Signing in...</span>
                    </button>
                </form>
            </section>

            <footer class="ta-footer">
                <div class="ta-footer-line">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>
                    <span>Secure Access • Authorized Users Only</span>
                </div>
                <p>© ${.now?string('yyyy')} SEL Tiger. All rights reserved.</p>
            </footer>
        </div>
    </main>
</body>
</html>
