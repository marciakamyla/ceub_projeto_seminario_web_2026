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
exports.ProfilesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const profiles_service_1 = require("./profiles.service");
const create_profile_dto_1 = require("./dto/create-profile.dto");
const update_profile_dto_1 = require("./dto/update-profile.dto");
const filter_profile_dto_1 = require("./dto/filter-profile.dto");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let ProfilesController = class ProfilesController {
    constructor(profilesService) {
        this.profilesService = profilesService;
    }
    create(createDto) {
        return this.profilesService.create(createDto);
    }
    findAll(filters) {
        return this.profilesService.findAll(filters);
    }
    findOne(id) {
        return this.profilesService.findOne(id);
    }
    update(id, updateDto) {
        return this.profilesService.update(id, updateDto);
    }
    remove(id) {
        return this.profilesService.remove(id);
    }
};
exports.ProfilesController = ProfilesController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)('JWT-auth'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({
        summary: 'Cadastrar novo perfil de acesso',
        description: 'Cria um novo perfil e vincula a lista de funcionalidades selecionadas.',
    }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Perfil cadastrado com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Dados de validação incorretos.' }),
    (0, swagger_1.ApiResponse)({ status: 409, description: 'Conflito: nome de perfil já cadastrado.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_profile_dto_1.CreateProfileDto]),
    __metadata("design:returntype", void 0)
], ProfilesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Listar perfis com paginação e filtros',
        description: 'Retorna perfis com parâmetros page, limit, search e status, incluindo contagem de usuários.',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista paginada de perfis.' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [filter_profile_dto_1.FilterProfileDto]),
    __metadata("design:returntype", void 0)
], ProfilesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Consultar perfil por ID',
        description: 'Retorna os detalhes do perfil, incluindo permissões vinculadas e contagem de usuários.',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Dados do perfil.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Perfil não encontrado.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProfilesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)('JWT-auth'),
    (0, swagger_1.ApiOperation)({
        summary: 'Atualizar perfil de acesso',
        description: 'Atualiza dados do perfil e suas funcionalidades associadas.',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Perfil atualizado com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Perfil não encontrado.' }),
    (0, swagger_1.ApiResponse)({ status: 409, description: 'Nome de perfil já existente.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_profile_dto_1.UpdateProfileDto]),
    __metadata("design:returntype", void 0)
], ProfilesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)('JWT-auth'),
    (0, swagger_1.ApiOperation)({
        summary: 'Excluir perfil de acesso',
        description: 'Exclui o perfil caso não possua usuários vinculados a ele.',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Perfil excluído com sucesso.' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Perfil não encontrado.' }),
    (0, swagger_1.ApiResponse)({ status: 409, description: 'Bloqueado: existem usuários vinculados ao perfil.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProfilesController.prototype, "remove", null);
exports.ProfilesController = ProfilesController = __decorate([
    (0, swagger_1.ApiTags)('Perfis de Acesso'),
    (0, common_1.Controller)('profiles'),
    __metadata("design:paramtypes", [profiles_service_1.ProfilesService])
], ProfilesController);
//# sourceMappingURL=profiles.controller.js.map