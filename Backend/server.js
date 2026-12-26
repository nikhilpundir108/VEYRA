import dotenv from 'dotenv';
dotenv.config();
import app from "./src/app.js";
import connectDb from "./src/config/db.js";

const PORT = process.env.PORT || 8080;

const startServer = async () => {
    try {
        await connectDb();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        })

    } catch (err) {
        console.error(` Failed to start server. Error: ${err.message}`);
        process.exit(1);
    }
}

startServer();
