import React from 'react'
import "./Portal.css"
import Notas from './Notas'
import Turmas from './Turmas'
import Notas2 from './Notas2'
import Notas3 from './Notas3'

import { useState } from 'react'

export const Portal = ({logoff}) => {
  const estagio1 = [{id:1, nome:"Turmas"},
{id:2, nome:"Notas"}, {id:3, nome:"Notas2"}, {id:4, nome:"Notas3"}];
  const [estagioN, setEstagioN] = useState(estagio1[0].nome); 
  const abrirNota = () => {
    setEstagioN(estagio1[1].nome)
  };
  const abrirNota2 = () => {
    setEstagioN(estagio1[2].nome)
  };
  const abrirNota3 = () => {
    setEstagioN(estagio1[3].nome)
  };

  return (
    <div className='container-fluid' style={{ background: 'url(public\test.png)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', height: '100vh' }}>
    <div className='Container-nav'>
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top" id="nav" style={{ zIndex: 100 }}>
    <div className="container-fluid">
        <a href="#" className="navbar-brand" style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>
            <img id='logo' src="public/bootstrap-logo.svg" style={{ fontSize: '1.8rem', marginRight: '5px', color: '#34e7f8' }}></img>
            Acadêmico
        </a>
        <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
      </button>
      <div className='collapse navbar-collapse' id='navbarNav'>
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
                <a className="nav-link" href="#" onMouseOver={(e) => e.target.style.color = '#34e7f8'}
                    onMouseOut={(e) => e.target.style.color = ''}>Sala de Aula Virtual</a>
            </li>
            <li className="nav-item">
                <a className="nav-link" href="#" onMouseOver={(e) => e.target.style.color = '#34e7f8'}
                    onMouseOut={(e) => e.target.style.color = ''}>Financeiro</a>
            </li>
            <li className="nav-item">
                <a className="nav-link" href="#" onMouseOver={(e) => e.target.style.color = '#34e7f8'}
                    onMouseOut={(e) => e.target.style.color = ''}>Histórico Acadêmico</a>
            </li>
            <li className="nav-item">
                <button  className="btn btn-unstyled"  onClick={logoff}  onMouseOver={(e) => e.target.style.color = '#34e7f8'}
                    onMouseOut={(e) => e.target.style.color = ''}>Logoff</button>
            </li>
        </ul>
        </div>
 
      <form className='form-inline my-2 my-lg-0 justify-content-end '>
        
        <div className="input-group" >
        <div className="input-group-append">
                <button className="btn btn-outline-primary " type="submit" style={{ display: 'flex', justifyContent: 'center',
                  border: '2px solid #007bff', color: '#333', fontSize: '16px',   height: '35px', width:'auto' }}> 
                  <img id='logo' src="public/search.svg" style={{ fontSize: '1.8rem',marginBottom: '15px', marginRight: '5px', justifyItems: 'center',
                   color: '#34e7f8', width:'25px', height:'20px'}}></img>
                  </button>

        </div>
          <input  className="form-control .custom-input" type="search" placeholder="Pesquisar" aria-label="Pesquisar" 
         style={{  border: '2px solid #007bff', color: '#333', fontSize: '16px', padding: '10px', 
          width: '150px', height: '35px'}} />
         
      </div>
     

      </form>
      
    </div>
</nav>

</div>
{estagioN === 'Turmas' && <Turmas abrirNota={abrirNota} abrirNota2={abrirNota2} abrirNota3={abrirNota3}/>}
{estagioN === 'Notas' && <Notas/>}
{estagioN === 'Notas2' && <Notas2/>}
{estagioN === 'Notas3' && <Notas3/>}


</div>
  )
}
export default Portal;