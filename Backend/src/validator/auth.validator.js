import { body, validationResult } from "express-validator";

function validateRequest(req, res, next) {
    const err = validationResult(req);

    if (!err.isEmpty()) {
        return res.status(400).json({ errors: err.array() });
    }

    next();
}

export const validateRegisterUser = [
    body("email").isEmail().withMessage("Invalid email format"),
    body("contact").notEmpty().withMessage("contact is required").matches(/^\d{10}$/).withMessage("contact must be 10 digit"),
    body("password").isLength({ min: 6 }).withMessage("password must be 6 digit long"),
    body("fullName").notEmpty().withMessage("fullname is required").isLength({ min: 3 }).withMessage("full name must be 3 digit long"),
    body("isSeller").isBoolean().withMessage("isSeller must be boolean value"),

    validateRequest
]