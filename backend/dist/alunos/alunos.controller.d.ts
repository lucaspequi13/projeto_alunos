import { AlunosService } from './alunos.service';
import { Aluno } from './aluno.entity';
export declare class AlunosController {
    private readonly alunosService;
    constructor(alunosService: AlunosService);
    findAll(): Promise<Aluno[]>;
    findOne(id: string): Promise<Aluno>;
    create(aluno: Aluno): Promise<Aluno>;
    update(id: string, aluno: Aluno): Promise<Aluno>;
    remove(id: string): Promise<void>;
    getAprovados(): Promise<Aluno[]>;
    getMedias(): Promise<{
        mediaNotas: number;
        mediaIdades: number;
    }>;
    getAlunosPorCurso(): Promise<any[]>;
}
