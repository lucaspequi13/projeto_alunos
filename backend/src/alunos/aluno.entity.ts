import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Aluno {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column()
  idade: number;

  @Column()
  curso: string;

  @Column({ type: 'decimal', precision: 4, scale: 2 })
  notaFinal: number;

  isAprovado(): boolean {
    return this.notaFinal >= 7;
  }

  toString(): string {
    return `Aluno: ${this.nome}, Idade: ${this.idade}, Curso: ${this.curso}, Nota: ${this.notaFinal}`;
  }
}