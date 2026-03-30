import { useState } from "react"
import { useNavigate } from "react-router-dom"

function DetectEmail(){

const [email,setEmail] = useState("")
const navigate = useNavigate()

const API_KEY = "3f3136f29d544ced81028a50e9a35428"

async function checkEmail(){

try{

const response = await fetch("https://app.abstractapi.com/api/email-reputation/settings",{

method:"POST",

headers:{
"Content-Type":"application/json",
"apikey":API_KEY
},

body:JSON.stringify({
email:email
})

})

const data = await response.json()

if(data.scam === true){

navigate("/result",{state:{result:"SCAM"}})

}else{

navigate("/result",{state:{result:"SAFE"}})

}

}catch(error){

alert("Error checking email")

}

}

return(

<div style={{textAlign:"center",marginTop:"200px"}}>

<h1>EMAIL DETECTION</h1>

<input
placeholder="Enter email"
onChange={(e)=>setEmail(e.target.value)}
/>

<br/><br/>

<button onClick={checkEmail}>
Check
</button>

</div>

)

}

export default DetectEmail