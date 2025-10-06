import React from 'react'
import './Turmas.css'

export const Turmas = ({abrirNota , abrirNota2, abrirNota3}) => {
    
  return (
<div className='container-fluid' id='turma'>

    <div className="row">
    <div className="col-md-1"></div>
     <div className="col-md-5 " style={{height:'100%'}}>
      <h1 className='h3 mb-3 fw-bold' >Seja bem vindo, Professor exemplo!</h1>
        <h4 className= 'h3 mb-3 fw-bold'>Acesse suas Turmas:</h4>
    <button className='btn btn-success' onClick={abrirNota} style={{width:'60%', marginTop:'40px'}}>Estrutura de dados: 2023.1A-EAD</button>
    <button className='btn btn-success' onClick={abrirNota2} style={{width:'60%', marginTop:'20px'}}>Estrutura de dados: 2023.1B-EAD</button>
    <button className='btn btn-success' onClick={abrirNota3} style={{width:'60%', marginTop:'20px', marginBottom:'30px'}}>Estrutura de dados: 2023.1C-EAD</button>
  
</div>        

    <div className="col-md-5" id='imagem'  >
    <img className='img-fluid' src='public\imagem.avif' alt='custom' style={{ height:'90%', width:'100%' }}/>
    </div>
    <div className="col-md-1"></div>
    </div>

     
     </div>
  )
}
export default Turmas;