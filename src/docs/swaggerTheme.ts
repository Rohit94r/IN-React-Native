export const swaggerUiOptions = {
  customSiteTitle: "Social API Studio",
  customCss: `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&display=swap');

    :root {
      --ink: #101114;
      --muted: #596170;
      --line: #e4e7ec;
      --paper: #fbfcff;
      --accent: #ff4d8d;
      --accent-strong: #7c3aed;
      --mint: #16a085;
    }

    body {
      margin: 0;
      background:
        radial-gradient(circle at top left, rgba(255, 77, 141, 0.16), transparent 34rem),
        linear-gradient(135deg, #fff7fb 0%, #f8fbff 45%, #effaf6 100%);
      color: var(--ink);
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    .swagger-ui {
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    .swagger-ui .topbar {
      background: rgba(16, 17, 20, 0.94);
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      padding: 12px 0;
    }

    .swagger-ui .topbar .download-url-wrapper .select-label,
    .swagger-ui .topbar .download-url-wrapper input {
      color: #f8fafc;
    }

    .swagger-ui .info {
      margin: 42px 0 28px;
      padding: 28px;
      background: rgba(255, 255, 255, 0.84);
      border: 1px solid rgba(16, 17, 20, 0.08);
      border-radius: 24px;
      box-shadow: 0 24px 80px rgba(15, 23, 42, 0.10);
      backdrop-filter: blur(18px);
    }

    .swagger-ui .info .title {
      color: var(--ink);
      font-size: clamp(32px, 5vw, 58px);
      font-weight: 800;
      letter-spacing: 0;
    }

    .swagger-ui .info p {
      color: var(--muted);
      font-size: 16px;
      line-height: 1.7;
      max-width: 880px;
    }

    .swagger-ui .scheme-container,
    .swagger-ui .opblock-tag,
    .swagger-ui .opblock {
      border-radius: 18px;
      box-shadow: 0 16px 46px rgba(15, 23, 42, 0.08);
    }

    .swagger-ui .opblock {
      overflow: hidden;
      border: 1px solid var(--line);
      transition: transform 160ms ease, box-shadow 160ms ease, border-color 160ms ease;
    }

    .swagger-ui .opblock:hover {
      transform: translateY(-3px);
      border-color: rgba(255, 77, 141, 0.34);
      box-shadow: 0 22px 58px rgba(15, 23, 42, 0.14);
    }

    .swagger-ui .opblock .opblock-summary {
      padding: 14px 18px;
    }

    .swagger-ui .opblock .opblock-summary-method {
      border-radius: 999px;
      min-width: 76px;
      font-weight: 800;
      letter-spacing: 0;
      text-shadow: none;
    }

    .swagger-ui .opblock-tag {
      background: rgba(255, 255, 255, 0.76);
      border: 1px solid rgba(16, 17, 20, 0.08);
      color: var(--ink);
      padding: 18px 22px;
      transition: background 160ms ease, transform 160ms ease;
    }

    .swagger-ui .opblock-tag:hover {
      background: #ffffff;
      transform: translateX(4px);
    }

    .swagger-ui .btn,
    .swagger-ui .btn.authorize,
    .swagger-ui .try-out__btn {
      border-radius: 999px;
      border-color: var(--accent);
      color: var(--accent);
      font-weight: 800;
      transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease, color 160ms ease;
    }

    .swagger-ui .btn:hover,
    .swagger-ui .btn.authorize:hover,
    .swagger-ui .try-out__btn:hover {
      background: var(--accent);
      color: #ffffff;
      transform: translateY(-2px);
      box-shadow: 0 12px 26px rgba(255, 77, 141, 0.24);
    }

    .swagger-ui input,
    .swagger-ui textarea,
    .swagger-ui select {
      border-radius: 14px;
      border-color: #d5dae3;
    }

    .swagger-ui a,
    .swagger-ui .link {
      color: var(--accent-strong);
    }
  `
};
