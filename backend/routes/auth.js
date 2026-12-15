const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/user");
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");

const router = express.Router();


// ======================================================
// EMAIL TRANSPORTER
// ======================================================

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});


// ======================================================
// GOOGLE CLIENT
// ======================================================

const googleClientId = process.env.GOOGLE_CLIENT_ID || process.env.VITE_GOOGLE_CLIENT_ID;
const googleClient = new OAuth2Client(googleClientId);


// ======================================================
// HELPER: GENERATE OTP
// ======================================================

function generateOTP() {
    return Math.floor(
        100000 + Math.random() * 900000
    ).toString();
}


// ======================================================
// REGISTER USER
// ======================================================

router.post("/register", async (req, res) => {

    try {

        const {
            name,
            email,
            password,
            role,
            studentId,
            facultyId,
            department,
            session,
            profilePhoto
        } = req.body;


        // ----------------------------------------------
        // BASIC VALIDATION
        // ----------------------------------------------

        if (!name || !email || !password || !role) {

            return res.status(400).json({
                message: "Name, email, password and role are required"
            });

        }


        const cleanRole = role.toLowerCase();
        const cleanEmail = email.trim().toLowerCase();


        // ----------------------------------------------
        // CHECK ROLE
        // ----------------------------------------------

        if (
            !["student", "faculty"].includes(cleanRole)
        ) {

            return res.status(400).json({
                message: "Role must be student or faculty"
            });

        }


        // ----------------------------------------------
        // ----------------------------------------------
        // STUDENT ID / FACULTY ID
        // ----------------------------------------------

        const finalStudentId = cleanRole === "student"
            ? (studentId ? studentId.trim() : "ST" + Math.floor(1000 + Math.random() * 9000))
            : null;

        const finalFacultyId = cleanRole === "faculty"
            ? (facultyId ? facultyId.trim() : "FAC" + Math.floor(100 + Math.random() * 900))
            : null;


        // ----------------------------------------------
        // CHECK EXISTING EMAIL
        // ----------------------------------------------

        const existingUser = await User.findOne({
            email: cleanEmail
        });


        if (existingUser && existingUser.isVerified) {

            return res.status(400).json({
                message: "Email already registered. Please sign in."
            });

        }


        // ----------------------------------------------
        // HASH PASSWORD
        // ----------------------------------------------

        const hashedPassword =
            await bcrypt.hash(password, 10);


        // ----------------------------------------------
        // GENERATE OTP
        // ----------------------------------------------

        const otp = generateOTP();

        const otpExpires =
            new Date(
                Date.now() + 10 * 60 * 1000 // 10 minutes expiry
            );


        // ----------------------------------------------
        // CREATE OR UPDATE UNVERIFIED USER
        // ----------------------------------------------

        let user;
        if (existingUser && !existingUser.isVerified) {
            existingUser.name = name.trim();
            existingUser.password = hashedPassword;
            existingUser.role = cleanRole;
            existingUser.studentId = finalStudentId;
            existingUser.facultyId = finalFacultyId;
            existingUser.department = department || "MCA";
            existingUser.session = session || "2024-2026";
            existingUser.profilePhoto = profilePhoto || null;
            existingUser.otp = otp;
            existingUser.otpExpires = otpExpires;
            user = await existingUser.save();
        } else {
            user = new User({
                name: name.trim(),
                email: cleanEmail,
                password: hashedPassword,
                role: cleanRole,
                studentId: finalStudentId,
                facultyId: finalFacultyId,
                department: department || "MCA",
                session: session || "2024-2026",
                profilePhoto: profilePhoto || null,
                isVerified: false,
                otp: otp,
                otpExpires: otpExpires
            });
            await user.save();
        }


        // ----------------------------------------------
        // SEND OTP EMAIL
        // ----------------------------------------------

        console.log("========================================");
        console.log(`🔐 POTENTIA OTP for ${cleanEmail}: ${otp}`);
        console.log("========================================");

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: cleanEmail,
            subject: "POTENTIA Email Verification OTP",
            text: `Hello ${name},

Your POTENTIA email verification OTP is:

${otp}

This OTP is valid for 10 minutes.

If you did not create a POTENTIA account, please ignore this email.

Regards,
POTENTIA Team`
        };

        try {
            await transporter.sendMail(mailOptions);
            console.log("OTP email delivered to:", cleanEmail);
        } catch (mailErr) {
            console.warn("⚠️ SMTP notice (Email delivery error, check app password):", mailErr.message);
        }

        return res.status(201).json({
            message: "Registration successful. OTP sent to your email.",
            email: user.email,
            devOtp: process.env.NODE_ENV !== "production" ? otp : undefined
        });


    } catch (error) {

        console.error(
            "Registration error:",
            error
        );

        return res.status(500).json({
            message: "Server error"
        });

    }

});


// ======================================================
// VERIFY OTP
// ======================================================

router.post("/verify-otp", async (req, res) => {

    try {

        const {
            email,
            otp
        } = req.body;


        // ----------------------------------------------
        // CHECK INPUT
        // ----------------------------------------------

        if (!email || !otp) {

            return res.status(400).json({

                message:
                    "Email and OTP are required"

            });

        }


        const cleanEmail =
            email.trim().toLowerCase();

        const cleanOTP =
            otp.trim();


        // ----------------------------------------------
        // FIND USER
        // ----------------------------------------------

        const user = await User.findOne({

            email: cleanEmail

        });


        if (!user) {

            return res.status(404).json({

                message:
                    "User not found"

            });

        }


        // ----------------------------------------------
        // ALREADY VERIFIED
        // ----------------------------------------------

        if (user.isVerified) {

            return res.status(400).json({

                message:
                    "Email is already verified"

            });

        }


        // ----------------------------------------------
        // CHECK OTP
        // ----------------------------------------------

        if (user.otp !== cleanOTP) {

            return res.status(400).json({

                message:
                    "Invalid OTP"

            });

        }


        // ----------------------------------------------
        // CHECK EXPIRY
        // ----------------------------------------------

        if (
            !user.otpExpires ||
            user.otpExpires < new Date()
        ) {

            return res.status(400).json({

                message:
                    "OTP has expired. Please request a new OTP."

            });

        }


        // ----------------------------------------------
        // VERIFY USER
        // ----------------------------------------------

        user.isVerified = true;

        user.otp = null;

        user.otpExpires = null;


        await user.save();


        console.log(
            "Email verified:",
            cleanEmail
        );


        return res.status(200).json({

            message:
                "Email verified successfully!"

        });


    } catch (error) {

        console.error(
            "OTP verification error:",
            error
        );

        return res.status(500).json({

            message:
                "Server error"

        });

    }

});


// ======================================================
// RESEND OTP
// ======================================================

router.post("/resend-otp", async (req, res) => {

    try {

        const { email } = req.body;


        // ----------------------------------------------
        // CHECK EMAIL
        // ----------------------------------------------

        if (!email) {

            return res.status(400).json({

                message:
                    "Email is required"

            });

        }


        const cleanEmail =
            email.trim().toLowerCase();


        // ----------------------------------------------
        // FIND USER
        // ----------------------------------------------

        const user = await User.findOne({

            email: cleanEmail

        });


        if (!user) {

            return res.status(404).json({

                message:
                    "User not found"

            });

        }


        // ----------------------------------------------
        // CHECK VERIFIED
        // ----------------------------------------------

        if (user.isVerified) {

            return res.status(400).json({

                message:
                    "Email is already verified"

            });

        }


        // ----------------------------------------------
        // GENERATE NEW OTP
        // ----------------------------------------------

        const newOTP = generateOTP();

        const newOTPExpires =
            new Date(
                Date.now() + 5 * 60 * 1000
            );


        // ----------------------------------------------
        // SAVE NEW OTP
        // ----------------------------------------------

        user.otp = newOTP;

        user.otpExpires = newOTPExpires;


        await user.save();


        // ----------------------------------------------
        // SEND NEW OTP
        // ----------------------------------------------

        const mailOptions = {

            from: process.env.EMAIL_USER,

            to: cleanEmail,

            subject:
                "POTENTIA New Verification OTP",

            text:
                `Your new POTENTIA verification OTP is:

${newOTP}

This OTP is valid for 5 minutes.

If you did not request this OTP, please ignore this email.

Regards,
POTENTIA Team`

        };


        await transporter.sendMail(
            mailOptions
        );


        console.log(
            "New OTP sent successfully to:",
            cleanEmail
        );


        return res.status(200).json({

            message:
                "A new OTP has been sent to your email."

        });


    } catch (error) {

        console.error(
            "Resend OTP error:",
            error
        );

        return res.status(500).json({

            message:
                "Unable to resend OTP"

        });

    }

});


// ======================================================
// NORMAL LOGIN
// ======================================================

router.post("/login", async (req, res) => {

    try {

        const {
            email,
            password
        } = req.body;


        // ----------------------------------------------
        // CHECK INPUT
        // ----------------------------------------------

        if (!email || !password) {

            return res.status(400).json({

                message:
                    "Email and password are required"

            });

        }


        const cleanEmail =
            email.trim().toLowerCase();


        // ----------------------------------------------
        // FIND USER
        // ----------------------------------------------

        const user = await User.findOne({

            email: cleanEmail

        });


        if (!user) {

            return res.status(404).json({

                message:
                    "User not found"

            });

        }


        // ----------------------------------------------
        // CHECK EMAIL VERIFICATION
        // ----------------------------------------------

        if (!user.isVerified) {

            return res.status(401).json({

                message:
                    "Please verify your email first"

            });

        }


        // ----------------------------------------------
        // CHECK PASSWORD
        // ----------------------------------------------

        const passwordMatch =
            await bcrypt.compare(
                password,
                user.password
            );


        if (!passwordMatch) {

            return res.status(401).json({

                message:
                    "Invalid email or password"

            });

        }


        // ----------------------------------------------
        // CREATE JWT
        // ----------------------------------------------

        const token = jwt.sign(

            {
                userId: user._id,
                role: user.role,
                email: user.email
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "1d"
            }

        );


        console.log(
            "Login successful:",
            user.email
        );


        return res.status(200).json({

            message:
                "Login successful",

            token: token,

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                studentId: user.studentId,
                facultyId: user.facultyId,
                department: user.department,
                session: user.session,
                profilePhoto: user.profilePhoto
            }
        });


    } catch (error) {

        console.error(
            "Login error:",
            error
        );

        return res.status(500).json({

            message:
                "Server error"

        });

    }

});


// ======================================================
// GOOGLE LOGIN
// ======================================================

router.post("/google", async (req, res) => {

    try {

        const {
            credential,
            role
        } = req.body;


        // ----------------------------------------------
        // CHECK GOOGLE CREDENTIAL
        // ----------------------------------------------

        if (!credential) {

            return res.status(400).json({

                message:
                    "Google credential is required"

            });

        }


        // ----------------------------------------------
        // VERIFY GOOGLE TOKEN
        // ----------------------------------------------

        const ticket =
            await googleClient.verifyIdToken({

                idToken: credential,

                audience:
                    googleClientId

            });


        const payload =
            ticket.getPayload();


        const googleId =
            payload.sub;

        const googleEmail =
            payload.email;

        const googleName =
            payload.name;

        const googlePicture =
            payload.picture;

        const emailVerified =
            payload.email_verified;


        // ----------------------------------------------
        // CHECK GOOGLE EMAIL
        // ----------------------------------------------

        if (!emailVerified) {

            return res.status(401).json({

                message:
                    "Google email is not verified"

            });

        }


        const cleanEmail =
            googleEmail
                .trim()
                .toLowerCase();


        // ----------------------------------------------
        // FIND EXISTING USER
        // ----------------------------------------------

        let user = await User.findOne({

            email: cleanEmail

        });


        // ----------------------------------------------
        // CREATE NEW GOOGLE USER
        // ----------------------------------------------

        if (!user) {

            const selectedRole =
                role &&
                ["student", "faculty"]
                    .includes(role.toLowerCase())
                    ? role.toLowerCase()
                    : "student";


            user = new User({

                name:
                    googleName || "Google User",

                email:
                    cleanEmail,

                password:
                    null,

                role:
                    selectedRole,

                studentId:
                    selectedRole === "student"
                        ? "ST" + Math.floor(1000 + Math.random() * 9000)
                        : null,

                facultyId:
                    selectedRole === "faculty"
                        ? "FAC" + Math.floor(100 + Math.random() * 900)
                        : null,

                department:
                    "MCA",

                session:
                    "2025-2027",

                profilePhoto:
                    googlePicture || null,

                googleId:
                    googleId,

                authProvider:
                    "google",

                isVerified:
                    true,

                otp:
                    null,

                otpExpires:
                    null

            });


            await user.save();


        } else {

            // ------------------------------------------
            // LINK GOOGLE TO EXISTING ACCOUNT
            // ------------------------------------------

            user.googleId =
                googleId;

            user.profilePhoto =
                user.profilePhoto ||
                googlePicture ||
                null;

            user.isVerified =
                true;


            await user.save();

        }


        // ----------------------------------------------
        // CREATE JWT
        // ----------------------------------------------

        const token = jwt.sign(

            {
                userId: user._id,
                role: user.role,
                email: user.email
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "1d"
            }

        );


        console.log(
            "Google login successful:",
            user.email
        );


        // ----------------------------------------------
        // RESPONSE
        // ----------------------------------------------

        return res.status(200).json({

            message:
                "Google login successful",

            token: token,

            user: {

                id: user._id,

                name: user.name,

                email: user.email,

                role: user.role,

                studentId:
                    user.studentId,

                facultyId:
                    user.facultyId,

                department:
                    user.department,

                session:
                    user.session,

                profilePhoto:
                    user.profilePhoto
            }

        });


    } catch (error) {

        console.error(
            "Google authentication error:",
            error
        );

        return res.status(401).json({

            message:
                "Google authentication failed"

        });

    }

});


// ======================================================
// EXPORT ROUTER
// ======================================================

module.exports = router;