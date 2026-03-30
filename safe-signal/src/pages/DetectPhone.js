const API_KEY = "5d9fa197d2564d0ebc4b0f06236f652c"
import { useState } from "react"

function DetectPhone(){

const [number,setNumber] = useState("")
const [apiKey,setApiKey] = useState("")

async function checkNumber(){

try{

const response = await fetch(
`https://phonevalidation.abstractapi.com/v1/?api_key=${apiKey}&phone=${number}`
)

const data = await response.json()

if(data.valid){

window.open("/result?status=safe","_blank")

}else{

window.open("/result?status=scam","_blank")

}

}catch(error){

alert("Error checking number")

}

}

return(

<div style={{textAlign:"center",marginTop:"200px"}}>

<h1>Phone Detection</h1>

<br/>

<input
placeholder="Enter API Key"
value={apiKey}
onChange={(e)=>setApiKey(e.target.value)}
style={{width:"250px"}}
/>

<br/><br/>

<input
placeholder="Enter Phone Number"
value={number}
onChange={(e)=>setNumber(e.target.value)}
style={{width:"250px"}}
/>

<br/><br/>

<button onClick={checkNumber}>
Check Number
</button>

</div>

)

}

export default DetectPhone