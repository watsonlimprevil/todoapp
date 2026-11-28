import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignUp(){
    const nav = useNavigate()
    const [email , setEmail] = useState('');
    const [password , setPassword] = useState('');
    const [error , setError] = useState('')

    async function handleSignUp(){
        if(!password || !email){
            setError('email and password must be set')
            return;
        }
        const res = await api(`/signup`,{
            method : 'POST',
            body : JSON.stringify({password , email})
        });
        if(res.ok){
            nav('/login')
        }
    }


    return(
        <div className="signup">
            <input 
            value={email}
            placeholder="enter  email"
            onChange={e => setEmail(e.target.value)}
            />

            <input 
            value={password}
            type="password"
            placeholder="enter password"
            onChange={e => setPassword(e.target.value)}
            />
            <button 
            style={{
                color :'white',
                background : '#2e2e2e',
                cursor : 'pointer'
            }}
            >Sign Up</button>

            
            <span 
            onClick={() => nav('/login')}
            >
                Already have a account
            </span>

            {error && <p>{error}</p>}
        </div>
    )
}