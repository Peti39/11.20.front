import { useState, type FormEvent } from 'react'

import './App.css'


interface ErrorInterface{
  message: string[]
  error: string
  statusCode: number
}

function App() {
  const [errors, setErrors] = useState<string[]>([])

  

  async function newServer(e: FormEvent<HTMLFormElement>){
    e.preventDefault()
    const checkingErrors = []

    const form = e.currentTarget;
    const data = new FormData(form);

    const adminemail = data.get("adminemail") as string
    const ip = data.get("ip") as string
    const installdate = data.get("installdate") as string
    const memory = data.get("memory") as string

    const endDateIso = new Date(installdate).toISOString().replace(/\.\d\d\d/, '');

  
    if(!adminemail||adminemail.trim().length === 0){checkingErrors.push("Admin Email must be")}
    if(!ip){checkingErrors.push("Ip must be ip 1")}
    if(ip.trim().length == 0){checkingErrors.push("Ip must be ip 2")}

    const memoryInt = parseInt(memory)
    if(!memoryInt){checkingErrors.push("Memory must be a number")}
    if(memoryInt < 1){checkingErrors.push("Memory must be a more than 0")}








    if(checkingErrors.length == 0){
    const resp = await fetch('http://localhost:3000/servers',{
    method: 'POST',
    headers:{
      'Content-Type':'application/json'
    },
    body: JSON.stringify({adminEmail: adminemail, ipAdress: ip, installedAt: endDateIso, memory: memory})
    });
    if(resp.status === 400){
      const body = await resp.json() as ErrorInterface;
      setErrors(body.message)

    }
  }else{
    setErrors(checkingErrors)
  }
  }
  

  return (
    <>
    <form onSubmit={newServer}>
      <label>AdminEmail</label>
      <input type="email" name='adminemail' required/><br />
      <label>ipAdress</label>
      <input type="text" name='ip' required/><br />
      <label>Intalled At</label>
      <input type='date' name='installdate' required/><br />
      <label>Memory</label>
      <input type="number" name='memory' required/><br />
      <button>Új szerver</button>

    </form>
    <p></p>
    <p>{errors.join(",")}</p>
    </>
  )
}

export default App
