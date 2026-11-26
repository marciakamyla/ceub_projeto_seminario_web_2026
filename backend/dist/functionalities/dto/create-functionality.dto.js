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
exports.CreateFunctionalityDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateFunctionalityDto {
    constructor() {
        this.status = 'ativo';
    }
}
exports.CreateFunctionalityDto = CreateFunctionalityDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Nome da funcionalidade / permissão',
        example: 'Aprovar Pedidos',
        minLength: 3,
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O nome da funcionalidade é obrigatório.' }),
    (0, class_validator_1.MinLength)(3, { message: 'O nome deve conter no mínimo 3 caracteres.' }),
    __metadata("design:type", String)
], CreateFunctionalityDto.prototype, "nome", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Descrição detalhada da funcionalidade',
        example: 'Permite autorizar pedidos de compra com alçada especial',
        minLength: 5,
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'A descrição da funcionalidade é obrigatória.' }),
    (0, class_validator_1.MinLength)(5, { message: 'A descrição deve conter no mínimo 5 caracteres.' }),
    __metadata("design:type", String)
], CreateFunctionalityDto.prototype, "descricao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Módulo do sistema ao qual pertence',
        example: 'Financeiro',
    }),
    (0, class_validator_1.IsNotEmpty)({ message: 'O módulo ao qual pertence é obrigatório.' }),
    __metadata("design:type", String)
], CreateFunctionalityDto.prototype, "modulo", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Status da funcionalidade (ativo ou inativo)',
        enum: ['ativo', 'inativo'],
        default: 'ativo',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['ativo', 'inativo'], { message: 'O status deve ser ativo ou inativo.' }),
    __metadata("design:type", String)
], CreateFunctionalityDto.prototype, "status", void 0);
//# sourceMappingURL=create-functionality.dto.js.map