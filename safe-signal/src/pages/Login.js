import { useNavigate } from "react-router-dom"
import { useState } from "react"

function Login(){

const navigate = useNavigate()

const [name,setName] = useState("")
const [phone,setPhone] = useState("")
const [code,setCode] = useState("+91")

function submit(){

if(name==="" || phone===""){
alert("Please fill all details")
return
}

localStorage.setItem("name",name)
localStorage.setItem("phone",code + phone)

navigate("/code")

}

return(

<div style={{textAlign:"center",marginTop:"200px"}}>

<h1>LOGIN</h1>

<br/>

<input
placeholder="Enter Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<br/><br/>

<select
value={code}
onChange={(e)=>setCode(e.target.value)}
>

<option value="+91">+91 India</option>
<option value="+1">+1 USA</option>
<option value="+44">+44 UK</option>
<option value="+61">+61 Australia</option>
<option value="+81">+81 Japan</option>

</select>

<input
placeholder="Phone Number"
value={phone}
onChange={(e)=>setPhone(e.target.value)}
style={{marginLeft:"10px"}}
/>

<br/><br/>

<button onClick={submit}>
Continue
</button>

</div>

)

}

export default Login