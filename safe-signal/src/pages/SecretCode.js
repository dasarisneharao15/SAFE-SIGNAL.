import { useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"

function SecretCode(){

const navigate = useNavigate()

const [generatedCode,setGeneratedCode] = useState("")
const [input,setInput] = useState("")

useEffect(()=>{

const names = ["Krishna","Govinda","Madhava","Gopala","Damodara","Keshava"]

const randomName = names[Math.floor(Math.random()*names.length)]
const randomNumber = Math.floor(100+Math.random()*900)

setGeneratedCode(randomName + "-" + randomNumber)

},[])

function check(){

if(input===generatedCode){

navigate("/details")

}else{

alert("Wrong code")

}

}

return(

<div style={{textAlign:"center",marginTop:"200px"}}>

<h1>SECRET CODE</h1>

<h2>{generatedCode}</h2>

<input
placeholder="Enter the code"
value={input}
onChange={(e)=>setInput(e.target.value)}
/>

<br/><br/>

<button onClick={check}>
Proceed
</button>

</div>

)

}

export default SecretCode