import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Aluno } from './aluno.entity';

@Injectable()
export class AlunosService {
  constructor(
    @InjectRepository(Aluno)
    private alunosRepository: Repository<Aluno>,
  ) {}

  findAll(): Promise<Aluno[]> {
    return this.alunosRepository.find();
  }

  findOne(id: number): Promise<Aluno> {
    return this.alunosRepository.findOne({ where: { id } });
  }

  create(aluno: Aluno): Promise<Aluno> {
    return this.alunosRepository.save(aluno);
  }

  async update(id: number, aluno: Aluno): Promise<Aluno> {
    await this.alunosRepository.update(id, aluno);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.alunosRepository.delete(id);
  }

  getAprovados(): Promise<Aluno[]> {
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
}