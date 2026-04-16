"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcrypt"));
const prisma_service_1 = require("../prisma/prisma.service");
let AdminService = class AdminService {
    prisma;
    jwt;
    constructor(prisma, jwt) {
        this.prisma = prisma;
        this.jwt = jwt;
    }
    async onModuleInit() {
        const username = process.env.ADMIN_USERNAME ?? 'admin';
        const password = process.env.ADMIN_PASSWORD ?? 'changeme123';
        const existing = await this.prisma.admin.findUnique({ where: { username } });
        if (!existing) {
            const passwordHash = await bcrypt.hash(password, 12);
            await this.prisma.admin.create({ data: { username, passwordHash } });
        }
    }
    async login(username, password) {
        const admin = await this.prisma.admin.findUnique({ where: { username } });
        if (!admin)
            throw new common_1.UnauthorizedException('Invalid credentials.');
        const valid = await bcrypt.compare(password, admin.passwordHash);
        if (!valid)
            throw new common_1.UnauthorizedException('Invalid credentials.');
        const token = this.jwt.sign({ sub: admin.id, username: admin.username });
        return { token };
    }
    async listSignups() {
        return this.prisma.signup.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }
    async updateSignup(id, patch) {
        const existing = await this.prisma.signup.findUnique({ where: { id } });
        if (!existing)
            throw new common_1.NotFoundException('Signup not found.');
        return this.prisma.signup.update({ where: { id }, data: patch });
    }
    async deleteSignup(id) {
        const existing = await this.prisma.signup.findUnique({ where: { id } });
        if (!existing)
            throw new common_1.NotFoundException('Signup not found.');
        await this.prisma.signup.delete({ where: { id } });
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService])
], AdminService);
//# sourceMappingURL=admin.service.js.map