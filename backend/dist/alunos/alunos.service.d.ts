import { Repository } from 'typeorm';
import { Aluno } from './aluno.entity';
export declare class AlunosService {
    private alunosRepository;
    constructor(alunosRepository: Repository<Aluno>);
    findAll(): Promise<Aluno[]>;
    findOne(id: number): Promise<Aluno>;
    create(aluno: Aluno): Promise<Aluno>;
    update(id: number, aluno: Aluno): Promise<Aluno>;
    remove(id: number): Promise<void>;
    getAprovados(): Promise<Aluno[]>;
    getMedias(): Promise<{
        mediaNotas: number;
        mediaIdades: number;
    }>;
    getAlunosPorCurso(): Promise<any[]>;
}
