require("dotenv").config();

const BREVO_API_KEY = process.env.BREVO_API_KEY;

const PORT = process.env.PORT || 3001;

const ALLOWED_ORIGINS = [
  "https://movexproduction.com",
  "https://www.movexproduction.com",
  "http://localhost:4200",
];

const LOGO_URL =
  "https://res.cloudinary.com/anfahmy/image/upload/v1797448661/IMG-20261215-WA0049_c1zjnx.jpg";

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

    company: escapeHtml(data.company),

    eventType: escapeHtml(data.eventType),

    eventDate: escapeHtml(data.eventDate),

    budget: escapeHtml(data.budget),

    message: escapeHtml(data.message).replace(/\n/g, "<br>"),
  };

  const safeSubjectName = data.fullName.replace(/[\r\n]/g, " ");

  // Premium MOVEX Email Template
  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light">
  <title>New MOVEX Website Inquiry</title>
</head>

<body style="
  margin:0;
  padding:0;
  background-color:#f1eef5;
  font-family:Arial,Helvetica,sans-serif;
  color:#240046;
">

  <table
    role="presentation"
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    style="background-color:#f1eef5;"
  >
    <tr>
      <td align="center">

        <table
          role="presentation"
          width="100%"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="
            max-width:650px;
            background-color:#ffffff;
            border-radius:16px;
            overflow:hidden;
          "
        >

          <!-- Header -->
          <tr>
            <td align="center" style="
              padding:38px 25px 30px;
              background-color:#390067;
              border-bottom:5px solid #ffd728;
            ">

              <img
                src="${LOGO_URL}"
                alt="MOVEX Productions"
                width="190"
                style="
                  display:block;
                  width:190px;
                  max-width:100%;
                  height:auto;
                  margin:0 auto 25px;
                  border:0;
                "
              >

              <h1 style="
                margin:0;
                color:#ffffff;
                font-size:25px;
                line-height:1.4;
                font-weight:700;
                letter-spacing:0.3px;
              ">
                New Website Inquiry
              </h1>

              <p style="
                margin:10px 0 0;
                color:#eacffc;
                font-size:14px;
                line-height:1.6;
              ">
                A new inquiry has arrived through your website.
              </p>

            </td>
          </tr>

          <!-- Intro -->
          <tr>
            <td style="padding:30px 30px 15px;">

              <p style="
                margin:0;
                color:#55515b;
                font-size:14px;
                line-height:1.8;
              ">
                You have received a new project inquiry from
                the MOVEX Productions website.
                Here are the submitted details:
              </p>

            </td>
          </tr>

          <!-- Contact Details -->
          <tr>
            <td style="padding:15px 30px;">

              <h2 style="
                margin:0 0 16px;
                color:#390067;
                font-size:17px;
                font-weight:700;
              ">
                Contact Details
              </h2>

              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  background-color:#faf8fc;
                  border:1px solid #eee7f4;
                  border-radius:10px;
                "
              >
                <tr>
                  <td style="padding:15px 18px;border-bottom:1px solid #eee7f4;">
                    <p style="margin:0 0 5px;color:#8b8194;font-size:11px;text-transform:uppercase;letter-spacing:0.8px;">
                      Full Name
                    </p>
                    <p style="margin:0;color:#240046;font-size:14px;font-weight:600;">
                      ${safe.fullName}
                    </p>
                  </td>
                </tr>

                <tr>
                  <td style="padding:15px 18px;border-bottom:1px solid #eee7f4;">
                    <p style="margin:0 0 5px;color:#8b8194;font-size:11px;text-transform:uppercase;letter-spacing:0.8px;">
                      Email Address
                    </p>
                    <p style="margin:0;color:#240046;font-size:14px;">
                      ${safe.email}
                    </p>
                  </td>
                </tr>

                <tr>
                  <td style="padding:15px 18px;border-bottom:1px solid #eee7f4;">
                    <p style="margin:0 0 5px;color:#8b8194;font-size:11px;text-transform:uppercase;letter-spacing:0.8px;">
                      Phone Number
                    </p>
                    <p style="margin:0;color:#240046;font-size:14px;">
                      ${safe.phone}
                    </p>
                  </td>
                </tr>

                <tr>
                  <td style="padding:15px 18px;">
                    <p style="margin:0 0 5px;color:#8b8194;font-size:11px;text-transform:uppercase;letter-spacing:0.8px;">
                      Company
                    </p>
                    <p style="margin:0;color:#240046;font-size:14px;">
                      ${safe.company || "Not provided"}
                    </p>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Event Details -->
          <tr>
            <td style="padding:15px 30px;">

              <h2 style="
                margin:0 0 16px;
                color:#390067;
                font-size:17px;
                font-weight:700;
              ">
                Event Details
              </h2>

              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  background-color:#faf8fc;
                  border:1px solid #eee7f4;
                  border-radius:10px;
                "
              >
                <tr>
                  <td style="padding:15px 18px;border-bottom:1px solid #eee7f4;">
                    <p style="margin:0 0 5px;color:#8b8194;font-size:11px;text-transform:uppercase;letter-spacing:0.8px;">
                      Event Type
                    </p>
                    <p style="margin:0;color:#240046;font-size:14px;font-weight:600;">
                      ${safe.eventType}
                    </p>
                  </td>
                </tr>

                <tr>
                  <td style="padding:15px 18px;border-bottom:1px solid #eee7f4;">
                    <p style="margin:0 0 5px;color:#8b8194;font-size:11px;text-transform:uppercase;letter-spacing:0.8px;">
                      Event Date
                    </p>
                    <p style="margin:0;color:#240046;font-size:14px;">
                      ${safe.eventDate || "Not provided"}
                    </p>
                  </td>
                </tr>

                <tr>
                  <td style="padding:15px 18px;">
                    <p style="margin:0 0 5px;color:#8b8194;font-size:11px;text-transform:uppercase;letter-spacing:0.8px;">
                      Estimated Budget
                    </p>
                    <p style="margin:0;color:#240046;font-size:14px;">
                      ${safe.budget || "Not provided"}
                    </p>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td style="padding:15px 30px 30px;">

              <h2 style="
                margin:0 0 16px;
                color:#390067;
                font-size:17px;
                font-weight:700;
              ">
                Client Message
              </h2>

              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  background-color:#fffdf2;
                  border:1px solid #f5e8a9;
                  border-left:4px solid #ffd728;
                  border-radius:8px;
                "
              >
                <tr>
                  <td style="
                    padding:20px;
                    color:#4b4055;
                    font-size:14px;
                    line-height:1.9;
                    word-break:break-word;
                  ">
                    ${safe.message}
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Reply Button -->
          <tr>
            <td align="center" style="padding:0 30px 35px;">

              <a
                href="mailto:${safe.email}"
                style="
                  display:inline-block;
                  padding:14px 30px;
                  background-color:#390067;
                  color:#ffffff;
                  text-decoration:none;
                  font-size:13px;
                  font-weight:700;
                  border-radius:7px;
                "
              >
                Reply to Client
              </a>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="
              padding:25px 20px;
              background-color:#f7f6f1;
              border-top:1px solid #eee9f1;
            ">

              <p style="
                margin:0;
                color:#390067;
                font-size:16px;
                font-weight:700;
                letter-spacing:0.5px;
              ">
                MOVEX Productions
              </p>

              <p style="
                margin:8px 0 15px;
                color:#77717e;
                font-size:12px;
                line-height:1.6;
              ">
                We Create the Moment .. From Idea to Execution
              </p>

              <a
                href="https://movexproduction.com"
                style="
                  color:#390067;
                  font-size:12px;
                  text-decoration:none;
                  font-weight:600;
                "
              >
                movexproduction.com
              </a>

              <p style="
                margin:18px 0 0;
                color:#aaa3b0;
                font-size:10px;
              ">
                This email was automatically generated by the MOVEX website.
              </p>

            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
`;

  // Plain Text Version
  const textContent = `
MOVEX PRODUCTIONS
New Website Inquiry

A new inquiry has arrived through your website.

CONTACT DETAILS
------------------------------
Full Name: ${data.fullName}
Email: ${data.email}
Phone: ${data.phone}
Company: ${data.company || "Not provided"}

EVENT DETAILS
------------------------------
Event Type: ${data.eventType}
Event Date: ${data.eventDate || "Not provided"}
Budget: ${data.budget || "Not provided"}

CLIENT MESSAGE
------------------------------
${data.message}

------------------------------
MOVEX Productions
We Create the Moment .. From Idea to Execution

https://movexproduction.com
`;

  return {
    htmlContent,
    textContent,
    safeSubjectName,
  };
}

module.exports = async function handler(req, res) {
  setCorsHeaders(req, res);

  // Browser preflight
  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  // Health Check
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
      console.error("Missing BREVO_MOVEX_API_KEY environment variable.");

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

    // Full Name Validation
    if (data.fullName.length < 3 || data.fullName.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid full name.",
      });
    }

    // Email Validation
    if (data.email.length > 150 || !isValidEmail(data.email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    // Phone Validation
    if (!/^(?=(?:\D*\d){8,15}\D*$)\+?[\d\s()-]+$/.test(data.phone)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid phone number.",
      });
    }

    // Event Type Validation
    if (!data.eventType) {
      return res.status(400).json({
        success: false,
        message: "Please select an event type.",
      });
    }

    // Message Validation
    if (data.message.length < 15 || data.message.length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid message.",
      });
    }

    const { htmlContent, textContent, safeSubjectName } = buildEmail(data);

    // Send Email Through Brevo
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
