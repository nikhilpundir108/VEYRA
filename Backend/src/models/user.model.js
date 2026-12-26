import mongoose from "mongoose";
import bcrypt from "bcryptjs";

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
        required: [true, "fullName is required"]
    },
    role: {
        type: String,
        enum: ["Buyer", "Seller"],
        default: "Buyer"
    }
})

userSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return;
    }
    const hashedPassword = await bcrypt.hash(this.password, 10);
    this.password = hashedPassword;
});

userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
}

const userModel = mongoose.model("user", userSchema);

export default userModel;
