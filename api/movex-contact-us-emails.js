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

  const safeSubjectName = data.fullName.replace(/[\r\n]/g, " ");

  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <meta name="color-scheme" content="light dark">
  <meta name="supported-color-schemes" content="light dark">

  <title>New MOVEX Inquiry</title>

  <style>
    :root {
      color-scheme: light dark;
      supported-color-schemes: light dark;
    }

    body,
    table,
    td,
    p,
    h1,
    h2,
    a {
      font-family: Arial, Helvetica, sans-serif;
    }

    body {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      -webkit-text-size-adjust: 100%;
      -ms-text-size-adjust: 100%;
    }

    table {
      border-spacing: 0;
      border-collapse: collapse;
    }

    img {
      border: 0;
      outline: none;
      text-decoration: none;
      display: block;
    }

    .email-bg {
      background-color: #f3f0f7 !important;
    }

    .email-card {
      background-color: #ffffff !important;
    }

    .surface {
      background-color: #f8f6fb !important;
      border-color: #ebe5f2 !important;
    }

    .message-surface {
      background-color: #fffbed !important;
      border-color: #f1e4a8 !important;
    }

    .main-text {
      color: #240046 !important;
    }

    .muted-text {
      color: #82788c !important;
    }

    .body-text {
      color: #51485c !important;
    }

    .divider {
      border-color: #eee9f2 !important;
    }

    .footer-bg {
      background-color: #f8f6fb !important;
    }

    .accent-text {
      color: #390067 !important;
    }

    .reply-button {
      background-color: #390067 !important;
      color: #ffffff !important;
    }

    @media (prefers-color-scheme: dark) {
      body,
      .email-bg {
        background-color: #100b17 !important;
      }

      .email-card {
        background-color: #1b1424 !important;
      }

      .surface {
        background-color: #251b30 !important;
        border-color: #3a2c47 !important;
      }

      .message-surface {
        background-color: #302719 !important;
        border-color: #655322 !important;
      }

      .main-text {
        color: #f5edff !important;
      }

      .muted-text {
        color: #b9a9c9 !important;
      }

      .body-text {
        color: #ded3e8 !important;
      }

      .divider {
        border-color: #382b43 !important;
      }

      .footer-bg {
        background-color: #17101f !important;
      }

      .accent-text {
        color: #eacffc !important;
      }

      .reply-button {
        background-color: #ffd728 !important;
        color: #240046 !important;
      }
    }

    @media only screen and (max-width: 600px) {
      .outer-padding {
        padding: 16px 10px !important;
      }

      .email-card {
        border-radius: 12px !important;
      }

      .header-padding {
        padding: 34px 22px 30px !important;
      }

      .content-padding {
        padding-left: 20px !important;
        padding-right: 20px !important;
      }

      .main-title {
        font-size: 23px !important;
      }

      .detail-cell {
        padding: 15px !important;
      }

      .reply-button {
        display: block !important;
        text-align: center !important;
      }
    }
  </style>
</head>

<body class="email-bg" style="
  margin:0;
  padding:0;
  background-color:#f3f0f7;
">

  <table
    role="presentation"
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    class="email-bg"
    style="background-color:#f3f0f7;"
  >
    <tr>
      <td align="center" class="outer-padding" style="padding:38px 16px;">

        <table
          role="presentation"
          width="100%"
          cellpadding="0"
          cellspacing="0"
          border="0"
          class="email-card"
          style="
            max-width:640px;
            background-color:#ffffff;
            border-radius:18px;
            overflow:hidden;
          "
        >

          <!-- Brand Header -->
          <tr>
            <td
              align="center"
              class="header-padding"
              style="
                padding:42px 30px 38px;
                background-color:#240046;
                border-top:5px solid #ffd728;
              "
            >

              <img
                src="${LOGO_URL}"
                width="175"
                alt="MOVEX Productions"
                style="
                  width:175px;
                  max-width:75%;
                  height:auto;
                  margin:0 auto 30px;
                "
              >

              <p style="
                margin:0 0 12px;
                color:#ffd728;
                font-size:10px;
                font-weight:700;
                letter-spacing:3px;
                text-transform:uppercase;
              ">
                MOVEX PRODUCTIONS
              </p>

              <h1
                class="main-title"
                style="
                  margin:0;
                  color:#ffffff;
                  font-size:29px;
                  line-height:1.3;
                  font-weight:700;
                  letter-spacing:-0.5px;
                "
              >
                A New Inquiry.
                <br>
                A New Possibility.
              </h1>

              <p style="
                margin:14px 0 0;
                color:#d9c5ec;
                font-size:13px;
                line-height:1.7;
              ">
                A new project request has arrived through your website.
              </p>

              <table
                role="presentation"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="margin:25px auto 0;"
              >
                <tr>
                  <td style="
                    width:38px;
                    height:3px;
                    background-color:#ffd728;
                    font-size:0;
                    line-height:0;
                  ">
                    &nbsp;
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Intro -->
          <tr>
            <td
              class="content-padding"
              style="padding:32px 34px 22px;"
            >
              <p
                class="body-text"
                style="
                  margin:0;
                  color:#51485c;
                  font-size:14px;
                  line-height:1.8;
                "
              >
                Hello MOVEX Team,
                <br><br>
                Someone is interested in working with you.
                Here is a summary of their inquiry and event requirements.
              </p>
            </td>
          </tr>

          <!-- Section: Contact -->
          <tr>
            <td
              class="content-padding"
              style="padding:12px 34px 22px;"
            >

              <table role="presentation" width="100%">
                <tr>
                  <td style="padding-bottom:14px;">
                    <p
                      class="accent-text"
                      style="
                        margin:0;
                        color:#390067;
                        font-size:11px;
                        font-weight:700;
                        letter-spacing:1.7px;
                        text-transform:uppercase;
                      "
                    >
                      01 / Contact Information
                    </p>
                  </td>
                </tr>
              </table>

              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                class="surface"
                style="
                  background-color:#f8f6fb;
                  border:1px solid #ebe5f2;
                  border-radius:12px;
                "
              >
                <tr>
                  <td
                    class="detail-cell divider"
                    width="50%"
                    valign="top"
                    style="
                      padding:19px 20px;
                      border-bottom:1px solid #eee9f2;
                      border-right:1px solid #eee9f2;
                    "
                  >
                    <p class="muted-text" style="
                      margin:0 0 8px;
                      color:#82788c;
                      font-size:10px;
                      font-weight:700;
                      letter-spacing:1px;
                      text-transform:uppercase;
                    ">
                      Full Name
                    </p>

                    <p class="main-text" style="
                      margin:0;
                      color:#240046;
                      font-size:14px;
                      line-height:1.5;
                      font-weight:700;
                      word-break:break-word;
                    ">
                      ${safe.fullName}
                    </p>
                  </td>

                  <td
                    class="detail-cell divider"
                    width="50%"
                    valign="top"
                    style="
                      padding:19px 20px;
                      border-bottom:1px solid #eee9f2;
                    "
                  >
                    <p class="muted-text" style="
                      margin:0 0 8px;
                      color:#82788c;
                      font-size:10px;
                      font-weight:700;
                      letter-spacing:1px;
                      text-transform:uppercase;
                    ">
                      Company
                    </p>

                    <p class="main-text" style="
                      margin:0;
                      color:#240046;
                      font-size:14px;
                      line-height:1.5;
                      font-weight:600;
                      word-break:break-word;
                    ">
                      ${safe.company}
                    </p>
                  </td>
                </tr>

                <tr>
                  <td
                    class="detail-cell divider"
                    width="50%"
                    valign="top"
                    style="
                      padding:19px 20px;
                      border-right:1px solid #eee9f2;
                    "
                  >
                    <p class="muted-text" style="
                      margin:0 0 8px;
                      color:#82788c;
                      font-size:10px;
                      font-weight:700;
                      letter-spacing:1px;
                      text-transform:uppercase;
                    ">
                      Email Address
                    </p>

                    <p style="
                      margin:0;
                      font-size:13px;
                      line-height:1.5;
                      word-break:break-word;
                    ">
                      <a
                        href="mailto:${safe.email}"
                        class="accent-text"
                        style="
                          color:#390067;
                          text-decoration:none;
                          font-weight:600;
                        "
                      >
                        ${safe.email}
                      </a>
                    </p>
                  </td>

                  <td
                    class="detail-cell"
                    width="50%"
                    valign="top"
                    style="padding:19px 20px;"
                  >
                    <p class="muted-text" style="
                      margin:0 0 8px;
                      color:#82788c;
                      font-size:10px;
                      font-weight:700;
                      letter-spacing:1px;
                      text-transform:uppercase;
                    ">
                      Phone Number
                    </p>

                    <p class="main-text" style="
                      margin:0;
                      color:#240046;
                      font-size:14px;
                      line-height:1.5;
                      font-weight:600;
                    ">
                      ${safe.phone}
                    </p>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Section: Event -->
          <tr>
            <td
              class="content-padding"
              style="padding:10px 34px 24px;"
            >

              <p class="accent-text" style="
                margin:0 0 14px;
                color:#390067;
                font-size:11px;
                font-weight:700;
                letter-spacing:1.7px;
                text-transform:uppercase;
              ">
                02 / Event Requirements
              </p>

              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                class="surface"
                style="
                  background-color:#f8f6fb;
                  border:1px solid #ebe5f2;
                  border-radius:12px;
                "
              >
                <tr>
                  <td
                    class="detail-cell divider"
                    style="
                      padding:19px 20px;
                      border-bottom:1px solid #eee9f2;
                    "
                  >
                    <p class="muted-text" style="
                      margin:0 0 8px;
                      color:#82788c;
                      font-size:10px;
                      font-weight:700;
                      letter-spacing:1px;
                      text-transform:uppercase;
                    ">
                      Event Type
                    </p>

                    <p class="main-text" style="
                      margin:0;
                      color:#240046;
                      font-size:16px;
                      line-height:1.5;
                      font-weight:700;
                    ">
                      ${safe.eventType}
                    </p>
                  </td>
                </tr>

                <tr>
                  <td
                    class="detail-cell divider"
                    style="
                      padding:19px 20px;
                      border-bottom:1px solid #eee9f2;
                    "
                  >
                    <p class="muted-text" style="
                      margin:0 0 8px;
                      color:#82788c;
                      font-size:10px;
                      font-weight:700;
                      letter-spacing:1px;
                      text-transform:uppercase;
                    ">
                      Event Date
                    </p>

                    <p class="main-text" style="
                      margin:0;
                      color:#240046;
                      font-size:14px;
                      line-height:1.5;
                      font-weight:600;
                    ">
                      ${safe.eventDate}
                    </p>
                  </td>
                </tr>

                <tr>
                  <td
                    class="detail-cell"
                    style="padding:19px 20px;"
                  >
                    <p class="muted-text" style="
                      margin:0 0 8px;
                      color:#82788c;
                      font-size:10px;
                      font-weight:700;
                      letter-spacing:1px;
                      text-transform:uppercase;
                    ">
                      Estimated Budget
                    </p>

                    <p class="main-text" style="
                      margin:0;
                      color:#240046;
                      font-size:14px;
                      line-height:1.5;
                      font-weight:700;
                    ">
                      ${safe.budget}
                    </p>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Section: Message -->
          <tr>
            <td
              class="content-padding"
              style="padding:8px 34px 30px;"
            >

              <p class="accent-text" style="
                margin:0 0 14px;
                color:#390067;
                font-size:11px;
                font-weight:700;
                letter-spacing:1.7px;
                text-transform:uppercase;
              ">
                03 / Client Message
              </p>

              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                class="message-surface"
                style="
                  background-color:#fffbed;
                  border:1px solid #f1e4a8;
                  border-left:4px solid #ffd728;
                  border-radius:10px;
                "
              >
                <tr>
                  <td style="padding:22px 20px;">
                    <p class="body-text" style="
                      margin:0;
                      color:#51485c;
                      font-size:14px;
                      line-height:1.9;
                      word-break:break-word;
                    ">
                      ${safe.message}
                    </p>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Reply CTA -->
          <tr>
            <td
              align="center"
              class="content-padding"
              style="padding:0 34px 38px;"
            >

              <p class="muted-text" style="
                margin:0 0 18px;
                color:#82788c;
                font-size:12px;
                line-height:1.7;
              ">
                Ready to take the conversation forward?
              </p>

              <a
                href="mailto:${safe.email}"
                class="reply-button"
                style="
                  display:inline-block;
                  padding:15px 34px;
                  background-color:#390067;
                  color:#ffffff;
                  text-decoration:none;
                  font-size:13px;
                  font-weight:700;
                  letter-spacing:0.3px;
                  border-radius:7px;
                "
              >
                Reply to Client &nbsp; &rarr;
              </a>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td
              align="center"
              class="footer-bg"
              style="
                padding:30px 24px;
                background-color:#f8f6fb;
                border-top:1px solid #eee9f2;
              "
            >

              <p class="accent-text" style="
                margin:0;
                color:#390067;
                font-size:17px;
                font-weight:800;
                letter-spacing:1.5px;
              ">
                MOVEX
              </p>

              <p class="muted-text" style="
                margin:7px 0 18px;
                color:#82788c;
                font-size:11px;
                letter-spacing:0.5px;
              ">
                PRODUCTIONS
              </p>

              <p class="body-text" style="
                margin:0 0 14px;
                color:#51485c;
                font-size:12px;
                line-height:1.7;
              ">
                We Create the Moment .. From Idea to Execution
              </p>

              <a
                href="https://movexproduction.com"
                class="accent-text"
                style="
                  color:#390067;
                  font-size:12px;
                  font-weight:700;
                  text-decoration:none;
                "
              >
                movexproduction.com
              </a>

              <p class="muted-text" style="
                margin:22px 0 0;
                color:#aaa1b3;
                font-size:10px;
                line-height:1.6;
              ">
                Automatically generated by the MOVEX website.
                <br>
                Please do not reply directly to this notification.
              </p>

            </td>
          </tr>

        </table>

        <p style="
          margin:18px 0 0;
          color:#968ba1;
          font-size:10px;
          line-height:1.6;
          text-align:center;
        ">
          MOVEX Productions &copy; ${new Date().getFullYear()}
        </p>

      </td>
    </tr>
  </table>

</body>
</html>
`;

  const textContent = `
MOVEX PRODUCTIONS
A New Inquiry. A New Possibility.

A new project request has arrived through your website.

01 / CONTACT INFORMATION

Full Name: ${data.fullName}
Email: ${data.email}
Phone: ${data.phone}
Company: ${data.company || "Not provided"}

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

  return {
    htmlContent,
    textContent,
    safeSubjectName,
  };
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
