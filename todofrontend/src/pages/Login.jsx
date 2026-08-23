import { useState } from "react";
import { api } from "../Api/client";
export default function Login(){
    const [email , setEmail] = useState('');
    const [password , setPassword] = useState('');
    const [errors , setErrors] = useState('')
    

    async function handleLogin(){

        if(!email || !password){
            setErrors('email and password must be sent')
        }
        const res = await api(`/login` , {
            method :'POST',
            body : JSON.stringify({email , password})
        });

        const data = res.json();

        if(data){
            localStorage.setItem('token' , data.token)
        }
    }

    return(
        <div className="login">
            <input
            value={email}
            placeholder="enter your email"
            type="email"
            onChange={e => setEmail(e.target.value)}
            />

            <input 
            value={password}
            placeholder="enter your password"
            onChange={e => setPassword(e.target.value)}
            />

            <button onClick={handleLogin}>Login</button>

            {errors && <p>{errors}</p>}
        </div>
    )
}