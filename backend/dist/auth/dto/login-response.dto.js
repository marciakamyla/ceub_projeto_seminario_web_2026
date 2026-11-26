"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginResponseDto = exports.UserPayloadDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class UserPayloadDto {
}
exports.UserPayloadDto = UserPayloadDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'user-admin' }),
    __metadata("design:type", String)
], UserPayloadDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Administrador do Sistema' }),
    __metadata("design:type", String)
], UserPayloadDto.prototype, "nome", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'admin@ceub.edu.br' }),
    __metadata("design:type", String)
], UserPayloadDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Administrador' }),
    __metadata("design:type", String)
], UserPayloadDto.prototype, "perfilNome", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: ['func-users-read', 'func-users-manage'] }),
    __metadata("design:type", Array)
], UserPayloadDto.prototype, "permissoes", void 0);
class LoginResponseDto {
}
exports.LoginResponseDto = LoginResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Token de autenticação JWT assinado',
        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    }),
    __metadata("design:type", String)
], LoginResponseDto.prototype, "accessToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Dados resumidos do usuário autenticado' }),
    __metadata("design:type", UserPayloadDto)
], LoginResponseDto.prototype, "user", void 0);
//# sourceMappingURL=login-response.dto.js.map