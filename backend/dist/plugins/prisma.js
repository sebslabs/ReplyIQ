"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.prismaPlugin = void 0;
const fastify_plugin_1 = __importDefault(require("fastify-plugin"));
const prisma_1 = require("../lib/prisma");
exports.prismaPlugin = (0, fastify_plugin_1.default)(async (fastify) => {
    fastify.decorate('prisma', prisma_1.prisma);
    fastify.addHook('onClose', async (fastify) => {
        await fastify.prisma.$disconnect();
    });
});
