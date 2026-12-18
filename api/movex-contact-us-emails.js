require("dotenv").config();

const BREVO_API_KEY = process.env.BREVO_API_KEY;

const ALLOWED_ORIGINS = [
  "https://movexproduction.com",
  "https://www.movexproduction.com",
  "http://localhost:4200",
];

const LOGO_URL =
  "https://res.cloudinary.com/anfahmy/image/upload/v1797615710/MOVEX-Transparent_y5777h.png";

const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";

const SENDER_EMAIL = "info@movexproduction.com";
const RECIPIENT_EMAIL = "info@movexproduction.com";

function setCorsHeaders(req, res) {
  const origin = req.headers.origin;

  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }

  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Max-Age", "86400");
}

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function cleanString(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function buildEmail(data) {
  const safe = {
    fullName: escapeHtml(data.fullName),
    email: escapeHtml(data.email),
    phone: escapeHtml(data.phone),
    company: escapeHtml(data.company || "Not provided"),
    eventType: escapeHtml(data.eventType),
    eventDate: escapeHtml(data.eventDate || "Not provided"),
    budget: escapeHtml(data.budget || "Not provided"),
    message: escapeHtml(data.message).replace(/\n/g, "<br>"),
  };

  const phoneHref = escapeHtml(data.phone.replace(/[^\d+]/g, ""));
  const safeSubjectName = data.fullName.replace(/[\r\n]/g, " ");
  const year = new Date().getFullYear();

  // Palette (dark-first so mobile auto-inversion doesn't break it)
  const C = {
    page: "#120022",
    card: "#1c0834",
    header: "#240046",
    surface: "#2a1247",
    border: "#3d2262",
    text: "#f5f0fa",
    body: "#e2d6ef",
    muted: "#b09cc6",
    accent: "#ffd728",
    accentText: "#240046",
  };

  const label = (text) => `
    <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:${C.muted};">
      ${text}
    </p>`;

  const row = (labelText, valueHtml, last = false) => `
    <tr>
      <td bgcolor="${C.surface}" style="padding:16px 20px;background-color:${C.surface};${
        last ? "" : `border-bottom:1px solid ${C.border};`
      }">
        ${label(labelText)}
        <p style="margin:0;font-size:15px;line-height:1.5;font-weight:600;color:${C.text};word-break:break-word;">
          ${valueHtml}
        </p>
      </td>
    </tr>`;

  const sectionTitle = (num, text) => `
    <p style="margin:0 0 12px;font-size:12px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:${C.accent};">
      ${num} &nbsp;|&nbsp; ${text}
    </p>`;

  const htmlContent = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="supported-color-schemes" content="light dark">
  <title>New MOVEX Inquiry</title>
  <style>
    :root { color-scheme: light dark; supported-color-schemes: light dark; }
    body { margin:0 !important; padding:0 !important; width:100% !important;
           -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
    table { border-spacing:0; border-collapse:collapse; }
    img { border:0; outline:none; text-decoration:none; display:block; }
    a { text-decoration:none; }
    @media only screen and (max-width:600px) {
      .outer { padding:0 !important; }
      .card { border-radius:0 !important; }
      .px { padding-left:20px !important; padding-right:20px !important; }
      .hero-title { font-size:24px !important; }
      .btn { display:block !important; text-align:center !important; }
    }
  </style>
</head>

<body bgcolor="${C.page}" style="margin:0;padding:0;background-color:${C.page};font-family:Arial,Helvetica,sans-serif;">

  <!-- Preheader (inbox preview text) -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.page};font-size:1px;line-height:1px;">
    ${safe.fullName} &middot; ${safe.eventType} &middot; ${safe.budget}
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.page}" style="background-color:${C.page};">
    <tr>
      <td align="center" class="outer" style="padding:32px 16px;">

        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="card"
               bgcolor="${C.card}"
               style="max-width:620px;background-color:${C.card};border-radius:16px;overflow:hidden;border:1px solid ${C.border};">

          <!-- Header -->
          <tr>
            <td align="center" bgcolor="${C.header}" class="px"
                style="padding:36px 30px 32px;background-color:${C.header};border-top:4px solid ${C.accent};">
              <img src="${LOGO_URL}" width="150" alt="MOVEX Productions"
                   style="width:150px;max-width:60%;height:auto;margin:0 auto 24px;">
              <p style="margin:0 0 14px;">
                <span style="display:inline-block;padding:6px 14px;border:1px solid ${C.accent};border-radius:20px;font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${C.accent};">
                  New Website Inquiry
                </span>
              </p>
              <h1 class="hero-title" style="margin:0;font-size:27px;line-height:1.3;font-weight:700;color:#ffffff;">
                ${safe.fullName}
              </h1>
              <p style="margin:10px 0 0;font-size:14px;line-height:1.6;color:${C.muted};">
                wants to work with you on a <strong style="color:${C.accent};">${safe.eventType}</strong>
              </p>
            </td>
          </tr>

          <!-- Contact -->
          <tr>
            <td class="px" style="padding:30px 30px 8px;">
              ${sectionTitle("01", "Contact Details")}
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                     style="border:1px solid ${C.border};border-radius:12px;overflow:hidden;">
                ${row("Full Name", safe.fullName)}
                ${row("Company", safe.company)}
                ${row(
                  "Email",
                  `<a href="mailto:${safe.email}" style="color:${C.accent};">${safe.email}</a>`,
                )}
                ${row(
                  "Phone",
                  `<a href="tel:${phoneHref}" style="color:${C.accent};">${safe.phone}</a>`,
                  true,
                )}
              </table>
            </td>
          </tr>

          <!-- Event -->
          <tr>
            <td class="px" style="padding:24px 30px 8px;">
              ${sectionTitle("02", "Event Requirements")}
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                     style="border:1px solid ${C.border};border-radius:12px;overflow:hidden;">
                ${row("Event Type", safe.eventType)}
                ${row("Event Date", safe.eventDate)}
                ${row("Estimated Budget", safe.budget, true)}
              </table>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td class="px" style="padding:24px 30px 8px;">
              ${sectionTitle("03", "Client Message")}
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td bgcolor="${C.surface}"
                      style="padding:20px;background-color:${C.surface};border-left:4px solid ${C.accent};border-radius:0 12px 12px 0;">
                    <p style="margin:0;font-size:15px;line-height:1.8;color:${C.body};word-break:break-word;">
                      ${safe.message}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td align="center" class="px" style="padding:30px 30px 36px;">
              <a href="mailto:${safe.email}?subject=${encodeURIComponent("Re: Your inquiry to MOVEX Productions")}"
                 class="btn"
                 style="display:inline-block;padding:15px 36px;background-color:${C.accent};color:${C.accentText};font-size:14px;font-weight:700;border-radius:8px;">
                Reply to ${escapeHtml(data.fullName.split(" ")[0])} &nbsp;&rarr;
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" bgcolor="${C.header}" class="px"
                style="padding:26px 24px;background-color:${C.header};border-top:1px solid ${C.border};">
              <p style="margin:0;font-size:16px;font-weight:800;letter-spacing:2px;color:#ffffff;">
                MOVEX <span style="color:${C.accent};">PRODUCTIONS</span>
              </p>
              <p style="margin:8px 0 12px;font-size:12px;line-height:1.6;color:${C.muted};">
                We Create the Moment .. From Idea to Execution
              </p>
              <a href="https://movexproduction.com" style="font-size:12px;font-weight:700;color:${C.accent};">
                movexproduction.com
              </a>
              <p style="margin:18px 0 0;font-size:11px;line-height:1.6;color:${C.muted};">
                Automatically generated by the MOVEX website.<br>
                &copy; ${year} MOVEX Productions
              </p>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>
</body>
</html>`;

  const textContent = `
MOVEX PRODUCTIONS - NEW WEBSITE INQUIRY

01 / CONTACT DETAILS
Full Name: ${data.fullName}
Company: ${data.company || "Not provided"}
Email: ${data.email}
Phone: ${data.phone}

02 / EVENT REQUIREMENTS
Event Type: ${data.eventType}
Event Date: ${data.eventDate || "Not provided"}
Estimated Budget: ${data.budget || "Not provided"}

03 / CLIENT MESSAGE
${data.message}

--------------------------------
MOVEX Productions
We Create the Moment .. From Idea to Execution
https://movexproduction.com
`;

  return { htmlContent, textContent, safeSubjectName };
}
module.exports = async function handler(req, res) {
  setCorsHeaders(req, res);

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method === "GET") {
    return res.status(200).json({
      success: true,
      service: "MOVEX API",
      status: "running",
      endpoint: "/api/movex-contact-us-emails",
    });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST, OPTIONS");

    return res.status(405).json({
      success: false,
      message: "Method not allowed.",
    });
  }

  try {
    if (!BREVO_API_KEY) {
      console.error("Missing BREVO_API_KEY environment variable.");

      return res.status(500).json({
        success: false,
        message: "Email service is not configured.",
      });
    }

    const body =
      typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};

    const data = {
      fullName: cleanString(body.fullName, 100),
      email: cleanString(body.email, 150).toLowerCase(),
      phone: cleanString(body.phone, 30),
      company: cleanString(body.company, 150),
      eventType: cleanString(body.eventType, 100),
      eventDate: cleanString(body.eventDate, 50),
      budget: cleanString(body.budget, 100),
      message: cleanString(body.message, 1000),
    };

    if (data.fullName.length < 3) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid full name.",
      });
    }

    if (!isValidEmail(data.email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    if (!/^(?=(?:\D*\d){8,15}\D*$)\+?[\d\s()-]+$/.test(data.phone)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid phone number.",
      });
    }

    if (!data.eventType) {
      return res.status(400).json({
        success: false,
        message: "Please select an event type.",
      });
    }

    if (data.message.length < 15) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid message.",
      });
    }

    const { htmlContent, textContent, safeSubjectName } = buildEmail(data);

    const response = await fetch(BREVO_API_URL, {
      method: "POST",

      headers: {
        accept: "application/json",
        "api-key": BREVO_API_KEY,
        "content-type": "application/json",
      },

      body: JSON.stringify({
        sender: {
          name: "MOVEX Productions",
          email: SENDER_EMAIL,
        },

        to: [
          {
            email: RECIPIENT_EMAIL,
            name: "MOVEX Productions",
          },
        ],

        replyTo: {
          email: data.email,
          name: data.fullName,
        },

        subject: `New Website Inquiry - ${safeSubjectName}`,

        htmlContent,
        textContent,
      }),
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error("Brevo API Error:", {
        status: response.status,
        response: result,
      });

      return res.status(502).json({
        success: false,
        message: "Email service is temporarily unavailable.",
      });
    }

    console.log("MOVEX inquiry email sent:", result.messageId);

    return res.status(200).json({
      success: true,
      message: "Inquiry email sent successfully.",
    });
  } catch (error) {
    console.error("Contact API Error:", {
      message: error.message,
      stack: error.stack,
    });

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later.",
    });
  }
};
