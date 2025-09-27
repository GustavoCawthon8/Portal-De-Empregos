import {useState} from "react";
import styles from "./Auth.module.scss";
import api from "../../api";
import { useNavigate } from "react-router-dom";

const Register = ()=>{
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async(e)=>{
    e.preventDefault();
    try{
      const response = await api.post("/user/register", {
        username,
        email,
        password
      });
      alert("Conta criada com sucesso!");
      navigate("/login");

    }catch(err){
      console.log("error ao logar");
      alert("Error no servidor: " + err);
    }
  }

    return(
      <section>
        <h1>Registro</h1>
        <form onSubmit={handleSubmit}>
          <label>Seu Nome</label>
          <input type="text" placeholder="Nome" name="username" value={username} onChange={(e)=>setUsername(e.target.value)} required/>

          <label>Seu Email</label>
          <input type="email" placeholder="Email" name="email" value={email} onChange={(e)=>setEmail(e.target.value)} required/>

          <label>Sua Senha</label>
          <input type="password" placeholder="Senha" name="password" value={password} onChange={(e)=>setPassword(e.target.value)} required/>
          <button type="submit">Cadastrar</button>
        </form>

        <div className={styles.options}>
          <p>Já tem uma conta? 
            <span>
              <a href="/login">Clique aqui</a>
            </span>
          </p>
          
        </div>
      </section>
    )
  }
  
export default Register;