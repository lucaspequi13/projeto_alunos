import React, { useState } from 'react'

// Classe Aluno conforme pedido no Exercício 2
class Aluno {
  constructor(nome, idade, curso, notaFinal) {
    this.nome = nome;
    this.idade = idade;
    this.curso = curso;
    this.notaFinal = notaFinal;
  }

  isAprovado() {
    return this.notaFinal >= 7;
  }

  toString() {
    return `Aluno: ${this.nome}, Idade: ${this.idade}, Curso: ${this.curso}, Nota: ${this.notaFinal}`;
  }
}

export default function App() {
  // Estado para armazenar a lista de alunos em memória (array de objetos)
  const [alunos, setAlunos] = useState([]);
  // Estado para o aluno sendo editado
  const [editando, setEditando] = useState(null);
  // Estado para o formulário
  const [formData, setFormData] = useState({
    nome: '',
    idade: '',
    curso: 'JavaScript',
    notaFinal: ''
  });

  const styles = {
    container: {
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '32px 24px',
      maxWidth: 800,
      margin: '0 auto',
      backgroundColor: '#f8fafc',
      minHeight: '100vh'
    },
    header: {
      marginBottom: 40,
      textAlign: 'center'
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: 700,
      color: '#0f172a',
      marginBottom: 16
    },
    subtitle: {
      fontSize: '1.1rem',
      color: '#64748b',
      maxWidth: 600,
      margin: '0 auto'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: 24,
      marginBottom: 40
    },
    card: {
      backgroundColor: 'white',
      borderRadius: 12,
      padding: 24,
      boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    },
    cardTitle: {
      fontSize: '1.1rem',
      fontWeight: 600,
      color: '#0f172a',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    },
    cardContent: {
      color: '#475569',
      fontSize: '0.95rem',
      lineHeight: 1.6
    },
    code: {
      backgroundColor: '#f1f5f9',
      padding: '2px 6px',
      borderRadius: 4,
      fontSize: '0.9em',
      fontFamily: 'monospace'
    },
    link: {
      color: '#2563eb',
      textDecoration: 'none',
      fontWeight: 500
    },
    footer: {
      borderTop: '1px solid #e2e8f0',
      paddingTop: 24,
      color: '#64748b',
      fontSize: '0.95rem',
      textAlign: 'center',
      lineHeight: 1.6
    },
    form: {
      marginBottom: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: 5
    },
    button: {
      padding: '8px 16px',
      backgroundColor: '#2563eb',
      color: 'white',
      border: 'none',
      borderRadius: 4,
      cursor: 'pointer'
    },
    deleteButton: {
      backgroundColor: '#dc2626'
    },
    editButton: {
      backgroundColor: '#059669'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: 20
    },
    th: {
      textAlign: 'left',
      padding: 12,
      backgroundColor: '#f1f5f9'
    },
    td: {
      padding: 12,
      borderTop: '1px solid #e2e8f0'
    },
    reportButton: {
      backgroundColor: '#6366f1',
      marginRight: 8
    }
  }

  // Handlers para o CRUD
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Criar nova instância da classe Aluno
    const novoAluno = new Aluno(
      formData.nome,
      parseInt(formData.idade),
      formData.curso,
      parseFloat(formData.notaFinal)
    );

    if (editando !== null) {
      // Editando aluno existente
      const alunosAtualizados = alunos.map((aluno, index) =>
        index === editando ? novoAluno : aluno
      );
      setAlunos(alunosAtualizados);
      setEditando(null);
      alert('Aluno atualizado com sucesso!');
    } else {
      // Adicionando novo aluno
      setAlunos([...alunos, novoAluno]);
      alert('Aluno cadastrado com sucesso!');
    }

    // Limpar formulário
    setFormData({
      nome: '',
      idade: '',
      curso: 'JavaScript',
      notaFinal: ''
    });
  };

  const handleEdit = (index) => {
    const aluno = alunos[index];
    setFormData({
      nome: aluno.nome,
      idade: aluno.idade,
      curso: aluno.curso,
      notaFinal: aluno.notaFinal
    });
    setEditando(index);
  };

  const handleDelete = (index) => {
    const novosAlunos = alunos.filter((_, i) => i !== index);
    setAlunos(novosAlunos);
    alert('Aluno excluído com sucesso!');
  };

  // Funções para relatórios usando filter, map, reduce, sort
  const getAprovados = () => {
    const aprovados = alunos.filter(aluno => aluno.isAprovado());
    alert(`Alunos aprovados:\n${aprovados.map(a => a.toString()).join('\n')}`);
  };

  const getMedias = () => {
    const mediaNotas = alunos.reduce((acc, aluno) => acc + aluno.notaFinal, 0) / alunos.length;
    const mediaIdades = alunos.reduce((acc, aluno) => acc + aluno.idade, 0) / alunos.length;
    alert(`Média das notas: ${mediaNotas.toFixed(2)}\nMédia das idades: ${mediaIdades.toFixed(1)}`);
  };

  const getAlunosPorCurso = () => {
    const porCurso = alunos.reduce((acc, aluno) => {
      acc[aluno.curso] = (acc[aluno.curso] || 0) + 1;
      return acc;
    }, {});
    alert(`Alunos por curso:\n${Object.entries(porCurso).map(([curso, qtd]) => `${curso}: ${qtd}`).join('\n')}`);
  };

  const getOrdemAlfabetica = () => {
    const ordenados = [...alunos].sort((a, b) => a.nome.localeCompare(b.nome));
    alert(`Alunos em ordem alfabética:\n${ordenados.map(a => a.nome).join('\n')}`);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Sistema de Gerenciamento de Alunos</h1>
        <p style={styles.subtitle}>DevTech Academy</p>
      </header>

      <form style={styles.form} onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label>Nome:</label>
          <input
            type="text"
            value={formData.nome}
            onChange={(e) => setFormData({...formData, nome: e.target.value})}
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label>Idade:</label>
          <input
            type="number"
            value={formData.idade}
            onChange={(e) => setFormData({...formData, idade: e.target.value})}
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label>Curso:</label>
          <select
            value={formData.curso}
            onChange={(e) => setFormData({...formData, curso: e.target.value})}
          >
            <option value="JavaScript">JavaScript</option>
            <option value="Python">Python</option>
            <option value="Java">Java</option>
            <option value="C#">C#</option>
            <option value="PHP">PHP</option>
            <option value="Ruby">Ruby</option>
            <option value="HTML/CSS">HTML/CSS</option>
            <option value="React">React</option>
            <option value="Angular">Angular</option>
            <option value="Vue.js">Vue.js</option>
            <option value="Node.js">Node.js</option>
            <option value="SQL">SQL</option>
            <option value="MongoDB">MongoDB</option>
          </select>
        </div>

        <div style={styles.formGroup}>
          <label>Nota Final:</label>
          <input
            type="number"
            step="0.1"
            value={formData.notaFinal}
            onChange={(e) => setFormData({...formData, notaFinal: e.target.value})}
            required
          />
        </div>

        <button type="submit" style={styles.button}>
          {editando !== null ? 'Atualizar' : 'Cadastrar'}
        </button>
      </form>

      <div>
        <h3>Relatórios</h3>
        <button onClick={getAprovados} style={{...styles.button, ...styles.reportButton}}>
          Alunos Aprovados
        </button>
        <button onClick={getMedias} style={{...styles.button, ...styles.reportButton}}>
          Médias
        </button>
        <button onClick={getAlunosPorCurso} style={{...styles.button, ...styles.reportButton}}>
          Alunos por Curso
        </button>
        <button onClick={getOrdemAlfabetica} style={{...styles.button, ...styles.reportButton}}>
          Ordem Alfabética
        </button>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Nome</th>
            <th style={styles.th}>Idade</th>
            <th style={styles.th}>Curso</th>
            <th style={styles.th}>Nota Final</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {alunos.map((aluno, index) => (
            <tr key={index}>
              <td style={styles.td}>{aluno.nome}</td>
              <td style={styles.td}>{aluno.idade}</td>
              <td style={styles.td}>{aluno.curso}</td>
              <td style={styles.td}>{aluno.notaFinal}</td>
              <td style={styles.td}>{aluno.isAprovado() ? 'Aprovado' : 'Reprovado'}</td>
              <td style={styles.td}>
                <button 
                  onClick={() => handleEdit(index)}
                  style={{...styles.button, ...styles.editButton}}
                >
                  Editar
                </button>
                <button 
                  onClick={() => handleDelete(index)}
                  style={{...styles.button, ...styles.deleteButton}}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
