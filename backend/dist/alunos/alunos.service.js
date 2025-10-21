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
exports.AlunosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const aluno_entity_1 = require("./aluno.entity");
let AlunosService = class AlunosService {
    constructor(alunosRepository) {
        this.alunosRepository = alunosRepository;
    }
    findAll() {
        return this.alunosRepository.find();
    }
    findOne(id) {
        return this.alunosRepository.findOne({ where: { id } });
    }
    create(aluno) {
        return this.alunosRepository.save(aluno);
    }
    async update(id, aluno) {
        await this.alunosRepository.update(id, aluno);
        return this.findOne(id);
    }
    async remove(id) {
        await this.alunosRepository.delete(id);
    }
    getAprovados() {
        return this.alunosRepository
            .createQueryBuilder('aluno')
            .where('aluno.notaFinal >= :nota', { nota: 7 })
            .getMany();
    }
    async getMedias() {
        const alunos = await this.findAll();
        return {
            mediaNotas: alunos.reduce((acc, aluno) => acc + Number(aluno.notaFinal), 0) / alunos.length,
            mediaIdades: alunos.reduce((acc, aluno) => acc + aluno.idade, 0) / alunos.length,
        };
    }
    async getAlunosPorCurso() {
        return this.alunosRepository
            .createQueryBuilder('aluno')
            .select('aluno.curso, COUNT(*) as quantidade')
            .groupBy('aluno.curso')
            .getRawMany();
    }
};
exports.AlunosService = AlunosService;
exports.AlunosService = AlunosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(aluno_entity_1.Aluno)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AlunosService);
//# sourceMappingURL=alunos.service.js.map