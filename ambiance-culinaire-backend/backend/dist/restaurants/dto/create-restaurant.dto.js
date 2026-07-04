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
exports.CreateRestaurantDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class HorairesDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: '12:00' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], HorairesDto.prototype, "ouverture", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '23:00' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], HorairesDto.prototype, "fermeture", void 0);
class CreateRestaurantDto {
}
exports.CreateRestaurantDto = CreateRestaurantDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'La Teranga' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateRestaurantDto.prototype, "nom", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Sénégalaise Traditionnelle' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateRestaurantDto.prototype, "cuisine", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Plateau' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateRestaurantDto.prototype, "quartier", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '12 Rue Moussé Diop, Plateau, Dakar' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateRestaurantDto.prototype, "adresse", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '+221338214567' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateRestaurantDto.prototype, "telephone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'contact@lateranga.sn' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], CreateRestaurantDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 80 }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CreateRestaurantDto.prototype, "capacite", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 4.8 }),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 1 }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(5),
    __metadata("design:type", Number)
], CreateRestaurantDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 342 }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateRestaurantDto.prototype, "nbAvis", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 8500 }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateRestaurantDto.prototype, "prixMoyen", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'https://example.com/restaurant.jpg' }),
    (0, class_validator_1.IsUrl)(),
    __metadata("design:type", String)
], CreateRestaurantDto.prototype, "imageUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Expérience authentique sénégalaise au cœur du Plateau.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateRestaurantDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: HorairesDto }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => HorairesDto),
    __metadata("design:type", HorairesDto)
], CreateRestaurantDto.prototype, "horaires", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [String], example: ['Traditionnel', 'Familial'] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], CreateRestaurantDto.prototype, "tags", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: true }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateRestaurantDto.prototype, "disponible", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [String], example: ['Thiéboudienne', 'Yassa'] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], CreateRestaurantDto.prototype, "specialites", void 0);
//# sourceMappingURL=create-restaurant.dto.js.map