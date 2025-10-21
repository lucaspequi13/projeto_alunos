import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AlunosForm = () => {
  const [alunos, setAlunos] = useState([]);
  const [formData, setFormData] = useState({
    nome: '',
    idade: '',
    curso: 'JavaScript',
    notaFinal: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [relatorios, setRelatorios] = useState({
    aprovados: [],
    medias: { mediaNotas: 0, mediaIdades: 0 },
    porCurso: []
  });

  useEffect(() => {
    fetchAlunos();
  }, []);

  const fetchAlunos = async () => {
    const response = await axios.get('/api/alunos');
    setAlunos(response.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`/api/alunos/${editingId}`, formData);
        console.log('Aluno atualizado com sucesso!');
      } else {
        await axios.post('/api/alunos', formData);
        console.log('Aluno cadastrado com sucesso!');
      }
      fetchAlunos();
      setFormData({ nome: '', idade: '', curso: 'JavaScript', notaFinal: '' });
      setEditingId(null);
    } catch (error) {
      console.error('Erro:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/alunos/${id}`);
      console.log('Aluno excluído com sucesso!');
      fetchAlunos();
    } catch (error) {
      console.error('Erro:', error);
    }
  };

  const handleEdit = (aluno) => {
    setFormData(aluno);
    setEditingId(aluno.id);
  };

  const fetchRelatorios = async () => {
    const [aprovados, medias, porCurso] = await Promise.all([
      axios.get('/api/alunos/relatorios/aprovados'),
      axios.get('/api/alunos/relatorios/medias'),
      axios.get('/api/alunos/relatorios/por-curso')
    ]);

    setRelatorios({
      aprovados: aprovados.data,
      medias: medias.data,
      porCurso: porCurso.data
    });
  };

  return (
    <div>
      <h2>Cadastro de Alunos</h2>
      
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome:</label>
          <input
            type="text"
            value={formData.nome}
            onChange={(e) => setFormData({...formData, nome: e.target.value})}
            required
          />
        </div>
        
        <div>
          <label>Idade:</label>
          <input
            type="number"
            value={formData.idade}
            onChange={(e) => setFormData({...formData, idade: e.target.value})}
            required
          />
        </div>
        
        <div>
          <label>Curso:</label>
          <select
            value={formData.curso}
            onChange={(e) => setFormData({...formData, curso: e.target.value})}
          >
            <option value="JavaScript">JavaScript</option>
            <option value="Python">Python</option>
            <option value="Java">Java</option>
          </select>
        </div>
        
        <div>
          <label>Nota Final:</label>
          <input
            type="number"
            step="0.1"
            value={formData.notaFinal}
            onChange={(e) => setFormData({...formData, notaFinal: e.target.value})}
            required
          />
        </div>
        
        <button type="submit">
          {editingId ? 'Atualizar' : 'Cadastrar'}
        </button>
      </form>

      <h3>Lista de Alunos</h3>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Idade</th>
            <th>Curso</th>
            <th>Nota Final</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {alunos.map((aluno) => (
            <tr key={aluno.id}>
              <td>{aluno.nome}</td>
              <td>{aluno.idade}</td>
              <td>{aluno.curso}</td>
              <td>{aluno.notaFinal}</td>
              <td>
                <button onClick={() => handleEdit(aluno)}>Editar</button>
                <button onClick={() => handleDelete(aluno.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Relatórios</h3>
      <button onClick={fetchRelatorios}>Gerar Relatórios</button>
      
      <div>
        <h4>Alunos Aprovados</h4>
        <ul>
          {relatorios.aprovados.map(aluno => (
            <li key={aluno.id}>{aluno.nome} - Nota: {aluno.notaFinal}</li>
          ))}
        </ul>

        <h4>Médias</h4>
        <p>Média das Notas: {relatorios.medias.mediaNotas.toFixed(2)}</p>
        <p>Média das Idades: {relatorios.medias.mediaIdades.toFixed(1)}</p>

        <h4>Alunos por Curso</h4>
        <ul>
          {relatorios.porCurso.map(curso => (
            <li key={curso.curso}>{curso.curso}: {curso.quantidade} aluno(s)</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AlunosForm;