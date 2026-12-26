import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    email: {
        type: String,
        required: [true, "email is required"],
        unique: true
    },
    contact: {
        type: String,
        required: [true, "contact no is required"],
    },
    password: {
        type: String,
        required: [true, "password is required"]
    },
    fullName: {
        type: String,
        reuired: [true, "fullName is required"]
    },
    role: {
        type: String,
        enum: ["Buyer", "Seller"],
        default: "Buyer"
    }
})

const userModel = mongoose.model("user", userSchema);

export default userModel;
