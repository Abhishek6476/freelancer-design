// const sendEmail = require("../utils/sendEmail");

// exports.contactController = async (req, res) => {
//   try {
//     const { name, email, message } = req.body;

//     console.log(name, email, message); // 👈 debug

//     if (!name || !email || !message) {
//       return res.status(400).json({
//         success: false,
//         message: "All fields are required",
//       });
//     }

//     const emailSent = await sendEmail(name, email, message);

//     if (emailSent) {
//       return res.status(200).json({
//         success: true,
//         message: "Message sent successfully",
//       });
//     } else {
//       return res.status(500).json({
//         success: false,
//         message: "Email failed",
//       });
//     }

//   } catch (error) {
//     console.log("Controller Error:", error); // 👈 IMPORTANT
//     res.status(500).json({
//       success: false,
//       message: "Server Error",
//     });
//   }
// };

const sendEmail = require("../utils/sendEmail");

exports.contactController = async (req, res) => {
  try {
    console.log("🔥 API Hit /api/contact");

    // 👇 Full body check
    console.log("📦 BODY DATA:", req.body);

    const { name, email, message } = req.body;

    // 👇 Individual values check
    console.log("👤 Name:", name);
    console.log("📧 Email:", email);
    console.log("💬 Message:", message);

    // Validation
    if (!name || !email || !message) {
      console.log("❌ Validation Failed");
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    console.log("📨 Sending Email...");

    const emailSent = await sendEmail(name, email, message);

    console.log("✅ Email Sent Result:", emailSent);

    if (emailSent) {
      return res.status(200).json({
        success: true,
        message: "Message sent successfully",
      });
    } else {
      return res.status(500).json({
        success: false,
        message: "Email failed",
      });
    }

  } catch (error) {
    console.log("🚨 CONTROLLER ERROR:");
    console.log(error); // full error

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};