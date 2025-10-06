import React from 'react'
import "./Notas.css"
import { useEffect, useState } from 'react';
export const Notas = () => {
  

  const [disciplinas, setDisciplinas] = useState([
    { RGM: 'J264646', nome: 'Junior Carvalho da Silva', av1: '', av2: '', media: '0',
     turma: '2023.2',  },
     { RGM: 'J123456', nome: 'Maria da Silva de Souza', av1: '', av2: '', media: '0', turma: '2023.2' },
     { RGM: 'J12500', nome: 'Luiz Souza dos Santos', av1: '', av2: '', media: '0', turma: '2023.2' },
     { RGM: 'J12502', nome: 'Jannekeli Vitor da Costa', av1: '', av2: '', media: '', turma: '2023.2' },
    // Outras disciplinas
  ]);
 
console.log(disciplinas[0].av1);
  const [editIndex, setEditIndex] = useState(null);

  const handleEdit = (index) => {
    setEditIndex(index);
  };
 
  const handleSave = () => {
    setEditIndex(null);
    // Aqui, você pode atualizar o estado ou enviar os dados para o servidor.
    const newMedia = (parseFloat(disciplinas[0].av1) + parseFloat(disciplinas[0].av2)) / 2;
    const updatedDisciplinas = [...disciplinas];
    updatedDisciplinas[0].media = newMedia.toFixed(2); 
    const newMedia1 = (parseFloat(disciplinas[1].av1) + parseFloat(disciplinas[1].av2)) / 2;
    const updatedDisciplinas1 = [...disciplinas];
    updatedDisciplinas1[1].media = newMedia1.toFixed(2);
    const newMedia2 = (parseFloat(disciplinas[2].av1) + parseFloat(disciplinas[2].av2)) / 2;
    const updatedDisciplinas2 = [...disciplinas];
    updatedDisciplinas2[2].media = newMedia2.toFixed(2)
    const newMedia3 = (parseFloat(disciplinas[3].av1) + parseFloat(disciplinas[3].av2)) / 2;
    const updatedDisciplinas3 = [...disciplinas];
    updatedDisciplinas3[3].media = newMedia3.toFixed(2)
  };

  const handlePIS = () => {
    setEditIndex(null);
    // Aqui, você pode atualizar o estado ou enviar os dados para o servidor.
    const newMedia = (parseFloat(disciplinas[0].av1)) * 0.076;
    const updatedDisciplinas = [...disciplinas];
    updatedDisciplinas[0].media = newMedia.toFixed(2); 
    const newMedia1 = (parseFloat(disciplinas[1].av1) + parseFloat(disciplinas[1].av2)) / 2;
    const updatedDisciplinas1 = [...disciplinas];
    updatedDisciplinas1[1].media = newMedia1.toFixed(2);
    const newMedia2 = (parseFloat(disciplinas[2].av1) + parseFloat(disciplinas[2].av2)) / 2;
    const updatedDisciplinas2 = [...disciplinas];
    updatedDisciplinas2[2].media = newMedia2.toFixed(2)
    const newMedia3 = (parseFloat(disciplinas[3].av1) + parseFloat(disciplinas[3].av2)) / 2;
    const updatedDisciplinas3 = [...disciplinas];
    updatedDisciplinas3[3].media = newMedia3.toFixed(2)
  };

  const handleCofins = () => {
    setEditIndex(null);
    // Aqui, você pode atualizar o estado ou enviar os dados para o servidor.
    const newMedia = (parseFloat(disciplinas[0].av1)) * 0.0165;
    const updatedDisciplinas = [...disciplinas];
    updatedDisciplinas[0].media = newMedia.toFixed(2); 
    const newMedia1 = (parseFloat(disciplinas[1].av1) + parseFloat(disciplinas[1].av2)) / 2;
    const updatedDisciplinas1 = [...disciplinas];
    updatedDisciplinas1[1].media = newMedia1.toFixed(2);
    const newMedia2 = (parseFloat(disciplinas[2].av1) + parseFloat(disciplinas[2].av2)) / 2;
    const updatedDisciplinas2 = [...disciplinas];
    updatedDisciplinas2[2].media = newMedia2.toFixed(2)
    const newMedia3 = (parseFloat(disciplinas[3].av1) + parseFloat(disciplinas[3].av2)) / 2;
    const updatedDisciplinas3 = [...disciplinas];
    updatedDisciplinas3[3].media = newMedia3.toFixed(2)
  };

    
  
  
  return (
    <div>
        <div id='about-area' style={{width: '100%'}}>
    <div className='container-fluid'>
      <div className="row ml-0">
        <div className="col-md-1"></div> 
          <div className="col-md-5" id='imagem' style={{paddingLeft: '0px'}}>
            <img className='img-fluid' src='public\professor.jpg' alt='custom' style={{ height:'100%' }}/>
          </div>
          <div className="col-md-5">
          <h3 id='bem' style={{ color: '#333',
  fontweight: 'bold', color: 'white'}}>Estrutura de dados: 2023.1A-EAD</h3>
  <h4>Alunos pedentes:</h4>
          
          <table id="example" className="table table-striped"  style={{ width: '100%', height: '50%', marginTop: '50px' }}>
      <thead>
        <tr>
          <th>RGM</th>
          <th>Nome</th>
          <th>AV1</th>
          <th>AV2</th>
          <th>Média</th>
          <th>Turma</th>
          <th>Salvar</th>
        </tr>
      </thead>
      <tbody>
        {disciplinas.map((disciplina, index) => (
          <tr key={index}>
            <td>{editIndex === index ? <input type="text"  value={disciplina.RGM} style={{width:'118%'}} /> : disciplina.RGM}</td>
            <td>{editIndex === index ? <input type="text"value={disciplina.nome}  /> : disciplina.nome}</td>
            <td>{editIndex === index ? <input type="text" required onChange={(e) =>disciplina.av1 = e.target.value} style={{width:'90%'}} /> : disciplina.av1}</td>
            <td>{editIndex === index ? <input type="text" required onChange={(e) =>disciplina.av2 = e.target.value} style={{width:'90%'}} /> : disciplina.av2}</td>
            <td>{editIndex === index ? <input type="text" value={disciplina.media} style={{width:'90%'}}/>: disciplina.media}</td>
            <td>{editIndex === index ? <input type="text" value={disciplina.turma} style={{width:'118%'}}/> : disciplina.turma}</td>
            <td>{editIndex === index ? <input type="text"  style={{width:'118%'}}/> : disciplina.turma}</td>
            <td> 
              {editIndex === index ? (
                <button onClick={handlePIS}>SalvarPis</button>
                
              ) : (
                <button onClick={() => handleEdit(index)}>EditarPIS</button>
              )}
            </td>
            <td> 
              {editIndex === index ? (
                <button onClick={handleSave}>SalvarCofins</button>
                
              ) : (
                <button onClick={() => handleEdit(index)}>EditarCofins</button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
          </div>
       <div className="col-md-1"></div>
      </div>
     </div>
    </div>
    </div>
  )
}
export default Notas;