import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { AlunosService } from './alunos.service';
import { Aluno } from './aluno.entity';

@Controller('alunos')
export class AlunosController {
  constructor(private readonly alunosService: AlunosService) {}

  @Get()
  findAll(): Promise<Aluno[]> {
    return this.alunosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Aluno> {
    return this.alunosService.findOne(+id);
  }

  @Post()
  create(@Body() aluno: Aluno): Promise<Aluno> {
    return this.alunosService.create(aluno);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() aluno: Aluno): Promise<Aluno> {
    return this.alunosService.update(+id, aluno);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.alunosService.remove(+id);
  }

  @Get('relatorios/aprovados')
  getAprovados(): Promise<Aluno[]> {
    return this.alunosService.getAprovados();
  }

  @Get('relatorios/medias')
  getMedias() {
    return this.alunosService.getMedias();
  }

  @Get('relatorios/por-curso')
  getAlunosPorCurso() {
    return this.alunosService.getAlunosPorCurso();
  }
}