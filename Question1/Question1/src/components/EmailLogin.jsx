import React, { Component, useState } from 'react'

function EmailLogin(){

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [status,setStatus] = useState("idle");
    const [message,setMessage] = useState("");
    const [token,setToken] = useState("");

    const loginHandle = async(e)=>{
        e.preventDefault();

        setStatus("Loading");
        setMessage("");
        setToken("");

        try {
            const res = await("https://dbioz2ek0e.execute-api.ap-south-1.amazonaws.com/mockapi/login",{
                method:"post",
                header:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({email,password})
            });
            
            const data  = await res.json();
            if(!res.ok){
                throw new Error(data.msg || "Login Failed");
            }
            setToken(data.token);
            setStatus("Success");
            setMessage("Login Successfull");

        } catch (error) {
            setStatus("error");
            setMessage(error.message);
        }
    }

    return(
        <div>
            <h2>Login Form</h2>
            <form>
                <div>
                    <label >Email</label>
                    <br />
                    <input type="email" 
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    required
                    />
                </div>
                <div>
                    <label >Password</label>
                    <br />
                    <input type="password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        required
                    />
                    
                </div>
                <button type='submit' disabled={status=="loading"}>
                    {status=="loading" ? "Logging in..." : "Login"}
                </button>
            </form>
            {status=="error" && <p>{message}</p>}
            <div>
                <p>{message}</p>
                <p>
                    <strong>Auth Token:</strong>
                </p>
                <code>{token}</code>
            </div>
        </div>
    )
}

export default EmailLogin;

