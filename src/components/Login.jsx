import React from 'react'
import { useState } from 'react';
import "./Login.css"

export const Login = ({fazerlogin}) => {
  const [email, setEmail] = useState(""); 
 const [senha, setSenha] = useState("");
 
  const enviodoform =  (e) => { 
    e.preventDefault();
    fazerlogin(email, senha);    
  } ;
  console.log(senha);
  console.log(email);

  return (

   

<div className="container">



<form className="form" onSubmit={enviodoform} >
<img src="public/bootstrap-logo.svg" className='mb-3' height='47' width='72'/>
<h1 className='h3 mb-3 fw-bold'>Acesse o Portal</h1>
<div className='form-floating'>
 <input type='text' className='form-control' id='floating input' placeholder='@exemple.com.br' required onChange={(e) =>setEmail(e.target.value)} 
 value={email}/>
 <label htmlFor='floating input'>Usuário</label> 
 </div>
 <div className="form-floating">
  <input type='password' className='form-control' id='floating input' placeholder='*******' required onChange={(e)=>setSenha(e.target.value)} 
  value={senha}/>
  <label htmlFor='floating input'>Senha</label> 
 </div>
 <div className="form-check text-start my-3">
                
        <input type="checkbox" className='form-check-input' id='flexCheckDefault'/>
        <label  className='form-check-label' htmlFor='flexCheckDefault'>Me lembre</label>  
              
               
  </div>
  <button type="submit" className="btn btn-primary w-100 py-2" >Entrar</button>
  </form>
   </div> 
   
  )
}
export default Login;