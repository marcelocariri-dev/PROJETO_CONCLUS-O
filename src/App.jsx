import { useState } from 'react';
import './App.css';
import Login from './components/Login';
import Portal from './components/Portal';


const estagios = [{id:1, nome:"Login"},
{id:2, nome:"Portal"},
];
const registro = [{id:1, email:"usuarioexemplo@gmail.com", senha: '1234'}]
console.log('emaildoregistro:' + registro[0].email) 

console.log('senharegistro:' + registro[0].senha) 

function App() {
 const [estagio, setEstagio] = useState(estagios[0].nome);


 const [autenticado, setAutenticado] = useState(false);
const logoff = () => {
  setEstagio(estagios[0].nome)
};
const fazerlogin = (email, senha) =>{

  if (registro[0].email === email && registro[0].senha === senha) {

setEstagio(estagios[1].nome)

  } else {
    alert('Login incorreto. Tente novamente.');
  }

};
  return (
<div className='App'>
{estagio === 'Login' && <Login fazerlogin={fazerlogin} 
/>} 
{estagio === 'Portal' && <Portal logoff={logoff}/>}



  </div>
      
    
  )
}

export default App
