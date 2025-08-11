# Security Policy

- We enforce strict security headers (CSP, HSTS, X-Frame-Options, etc.) via `middleware.ts`.
- All form inputs are validated with Zod. A honeypot and IP rate limiting help mitigate spam/abuse.
- Secrets are never committed. Use environment variables per `.env.example`.
- Dependencies should be updated monthly. Run `npm audit` and address high/critical issues promptly.
- Report vulnerabilities to security@example.com.
