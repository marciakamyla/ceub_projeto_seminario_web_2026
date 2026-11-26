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
exports.CreateProfileDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateProfileDto {
    constructor() {
        this.status = 'ativo';
        this.funcionalidadesIds = [];
    }
}
exports.CreateProfileDto = CreateProfileDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Nome do perfil de acesso',
        example: 'Gerente Financeiro',
        minLength: 3,
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O nome do perfil é obrigatório.' }),
    (0, class_validator_1.MinLength)(3, { message: 'O nome do perfil deve conter no mínimo 3 caracteres.' }),
    __metadata("design:type", String)
], CreateProfileDto.prototype, "nome", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Descrição do escopo do perfil',
        example: 'Acesso a relatórios e aprovação de pagamentos',
        minLength: 5,
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'A descrição do perfil é obrigatória.' }),
    (0, class_validator_1.MinLength)(5, { message: 'A descrição deve conter no mínimo 5 caracteres.' }),
    __metadata("design:type", String)
], CreateProfileDto.prototype, "descricao", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Status do perfil (ativo ou inativo)',
        enum: ['ativo', 'inativo'],
        default: 'ativo',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['ativo', 'inativo'], { message: 'O status deve ser ativo ou inativo.' }),
    __metadata("design:type", String)
], CreateProfileDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Lista de IDs de funcionalidades associadas ao perfil',
        example: ['func-users-read', 'func-reports-read'],
        type: [String],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'funcionalidadesIds deve ser uma lista de strings.' }),
    (0, class_validator_1.IsString)({ each: true, message: 'Cada identificador de funcionalidade deve ser uma string.' }),
    __metadata("design:type", Array)
], CreateProfileDto.prototype, "funcionalidadesIds", void 0);
//# sourceMappingURL=create-profile.dto.js.map