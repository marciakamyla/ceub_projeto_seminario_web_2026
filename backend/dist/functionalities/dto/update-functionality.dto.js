"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateFunctionalityDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_functionality_dto_1 = require("./create-functionality.dto");
class UpdateFunctionalityDto extends (0, swagger_1.PartialType)(create_functionality_dto_1.CreateFunctionalityDto) {
}
exports.UpdateFunctionalityDto = UpdateFunctionalityDto;
//# sourceMappingURL=update-functionality.dto.js.map