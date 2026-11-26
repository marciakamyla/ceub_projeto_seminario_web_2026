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
exports.CreateUserDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateUserDto {
    constructor() {
        this.status = 'ativo';
    }
}
exports.CreateUserDto = CreateUserDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Nome completo do usuário',
        example: 'Ana Beatriz Souza',
        minLength: 3,
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O nome completo é obrigatório.' }),
    (0, class_validator_1.MinLength)(3, { message: 'O nome deve conter no mínimo 3 caracteres.' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "nome", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'E-mail corporativo único no sistema',
        example: 'ana.souza@ceub.edu.br',
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O e-mail é obrigatório.' }),
    (0, class_validator_1.IsEmail)({}, { message: 'Informe um endereço de e-mail válido.' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Telefone de contato com DDD',
        example: '(61) 98765-4321',
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O telefone é obrigatório.' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "telefone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Identificador do perfil associado',
        example: 'prof-operador',
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Selecione um perfil de acesso válido.' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "perfilId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Status do usuário no sistema',
        enum: ['ativo', 'inativo'],
        default: 'ativo',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['ativo', 'inativo'], { message: 'O status deve ser ativo ou inativo.' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Senha inicial de acesso (se omitida, será 123456)',
        example: 'senhaForte@123',
        minLength: 6,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MinLength)(6, { message: 'A senha deve conter no mínimo 6 caracteres.' }),
    __metadata("design:type", String)
], CreateUserDto.prototype, "senha", void 0);
//# sourceMappingURL=create-user.dto.js.map