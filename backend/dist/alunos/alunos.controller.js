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
exports.AlunosController = void 0;
const common_1 = require("@nestjs/common");
const alunos_service_1 = require("./alunos.service");
const aluno_entity_1 = require("./aluno.entity");
let AlunosController = class AlunosController {
    constructor(alunosService) {
        this.alunosService = alunosService;
    }
    findAll() {
        return this.alunosService.findAll();
    }
    findOne(id) {
        return this.alunosService.findOne(+id);
    }
    create(aluno) {
        return this.alunosService.create(aluno);
    }
    update(id, aluno) {
        return this.alunosService.update(+id, aluno);
    }
    remove(id) {
        return this.alunosService.remove(+id);
    }
    getAprovados() {
        return this.alunosService.getAprovados();
    }
    getMedias() {
        return this.alunosService.getMedias();
    }
    getAlunosPorCurso() {
        return this.alunosService.getAlunosPorCurso();
    }
};
exports.AlunosController = AlunosController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AlunosController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AlunosController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [aluno_entity_1.Aluno]),
    __metadata("design:returntype", Promise)
], AlunosController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, aluno_entity_1.Aluno]),
    __metadata("design:returntype", Promise)
], AlunosController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AlunosController.prototype, "remove", null);
__decorate([
    (0, common_1.Get)('relatorios/aprovados'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AlunosController.prototype, "getAprovados", null);
__decorate([
    (0, common_1.Get)('relatorios/medias'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AlunosController.prototype, "getMedias", null);
__decorate([
    (0, common_1.Get)('relatorios/por-curso'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AlunosController.prototype, "getAlunosPorCurso", null);
exports.AlunosController = AlunosController = __decorate([
    (0, common_1.Controller)('alunos'),
    __metadata("design:paramtypes", [alunos_service_1.AlunosService])
], AlunosController);
//# sourceMappingURL=alunos.controller.js.map