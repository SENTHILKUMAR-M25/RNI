"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const app_1 = __importDefault(require("./app"));
const logger_1 = require("./utils/logger");
const redis_1 = require("./config/redis");
const PORT = process.env.PORT || 5000;
async function bootstrap() {
    try {
        await (0, redis_1.connectRedis)();
        app_1.default.listen(PORT, () => {
            logger_1.logger.info(`Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
        });
    }
    catch (error) {
        logger_1.logger.error("Failed to start server:", error);
        process.exit(1);
    }
}
process.on("unhandledRejection", (err) => {
    logger_1.logger.error("UNHANDLED REJECTION:", err.message);
    process.exit(1);
});
process.on("uncaughtException", (err) => {
    logger_1.logger.error("UNCAUGHT EXCEPTION:", err.message);
    process.exit(1);
});
bootstrap();
//# sourceMappingURL=server.js.map