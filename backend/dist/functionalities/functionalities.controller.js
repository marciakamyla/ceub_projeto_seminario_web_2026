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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FunctionalitiesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const functionalities_service_1 = require("./functionalities.service");
const create_functionality_dto_1 = require("./dto/create-functionality.dto");
const update_functionality_dto_1 = require("./dto/update-functionality.dto");
const filter_functionality_dto_1 = require("./dto/filter-functionality.dto");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let FunctionalitiesController = class FunctionalitiesController {
    constructor(functionalitiesService) {
        this.functionalitiesService = functionalitiesService;
    }
    create(createDto) {
        return this.functionalitiesService.create(createDto);
    }
    findAll(filters) {
        return this.functionalitiesService.findAll(filters);
    }
    findOne(id) {
        return this.functionalitiesService.findOne(id);
    }
    update(id, updateDto) {
        return this.functionalitiesService.update(id, updateDto);
    }
    remove(id) {
        return this.functionalitiesService.remove(id);
    }
};
exports.FunctionalitiesController = FunctionalitiesController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)('JWT-auth'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({
        summary: 'Cadastrar nova funcionalidade',
        description: 'Cria um novo registro de funcionalidade com módulo e status.',
    }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Funcionalidade cadastrada com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados de validação inválidos.' }),
    (0, swagger_1.ApiResponse)({ status: 409, description: 'Nome de funcionalidade já existente.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_functionality_dto_1.CreateFunctionalityDto]),
    __metadata("design:returntype", void 0)
], FunctionalitiesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Listar funcionalidades com paginação e filtros',
        description: 'Retorna a listagem paginada com parâmetros page, limit, search, status e modulo.',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista paginada de funcionalidades.' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [filter_functionality_dto_1.FilterFunctionalityDto]),
    __metadata("design:returntype", void 0)
], FunctionalitiesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Consultar funcionalidade por ID',
        description: 'Retorna os detalhes de uma funcionalidade específica.',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Dados da funcionalidade.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Funcionalidade não encontrada.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FunctionalitiesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)('JWT-auth'),
    (0, swagger_1.ApiOperation)({
        summary: 'Atualizar funcionalidade existente',
        description: 'Atualiza parcialmente os campos de uma funcionalidade.',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Funcionalidade atualizada com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Funcionalidade não encontrada.' }),
    (0, swagger_1.ApiResponse)({ status: 409, description: 'Conflito de nome duplicado.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_functionality_dto_1.UpdateFunctionalityDto]),
    __metadata("design:returntype", void 0)
], FunctionalitiesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)('JWT-auth'),
    (0, swagger_1.ApiOperation)({
        summary: 'Excluir funcionalidade',
        description: 'Remove uma funcionalidade e desvincula de quaisquer perfis associados.',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Funcionalidade excluída com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Funcionalidade não encontrada.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FunctionalitiesController.prototype, "remove", null);
exports.FunctionalitiesController = FunctionalitiesController = __decorate([
    (0, swagger_1.ApiTags)('Funcionalidades'),
    (0, common_1.Controller)('functionalities'),
    __metadata("design:paramtypes", [functionalities_service_1.FunctionalitiesService])
], FunctionalitiesController);
//# sourceMappingURL=functionalities.controller.js.map