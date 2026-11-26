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
exports.PaginatedResultDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class PaginatedResultDto {
    constructor(data, total, page, limit) {
        this.data = data;
        this.total = total;
        this.page = Number(page);
        this.limit = Number(limit);
        this.totalPages = Math.ceil(total / this.limit) || 1;
    }
}
exports.PaginatedResultDto = PaginatedResultDto;
__decorate([
    (0, swagger_1.ApiProperty)({ isArray: true, description: 'Lista de registros retornados' }),
    __metadata("design:type", Array)
], PaginatedResultDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Página atual retornada', example: 1 }),
    __metadata("design:type", Number)
], PaginatedResultDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Limite de registros por página', example: 10 }),
    __metadata("design:type", Number)
], PaginatedResultDto.prototype, "limit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total de registros disponíveis no banco', example: 42 }),
    __metadata("design:type", Number)
], PaginatedResultDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total de páginas calculadas', example: 5 }),
    __metadata("design:type", Number)
], PaginatedResultDto.prototype, "totalPages", void 0);
//# sourceMappingURL=paginated-result.dto.js.map