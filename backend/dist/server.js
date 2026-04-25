"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const app_1 = require("./app");
const start = async () => {
    try {
        const app = await (0, app_1.buildApp)();
        const port = Number(process.env.PORT) || 3001;
        await app.listen({
            port,
            host: '0.0.0.0'
        });
        console.log(`🚀 ReplyIQ Backend running on http://localhost:${port}`);
    }
    catch (err) {
        console.error(err);
        process.exit(1);
    }
};
start();
