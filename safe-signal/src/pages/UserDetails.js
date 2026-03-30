import { useState } from "react"
import { useNavigate } from "react-router-dom"

function UserDetails(){

const navigate = useNavigate()

const [email,setEmail] = useState("")
const [age,setAge] = useState("")
const [city,setCity] = useState("")
const [state,setState] = useState("")
const [source,setSource] = useState("")

function next(){

localStorage.setItem("email",email)
localStorage.setItem("age",age)
localStorage.setItem("city",city)
localStorage.setItem("state",state)
localStorage.setItem("source",source)

navigate("/home")

}

return(

<div style={{textAlign:"center",marginTop:"120px"}}>

<h1>USER DETAILS</h1>

<input placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<br/><br/>

<input placeholder="Age"
onChange={(e)=>setAge(e.target.value)}
/>

<br/><br/>

<input placeholder="City"
onChange={(e)=>setCity(e.target.value)}
/>

<br/><br/>

<input placeholder="State"
onChange={(e)=>setState(e.target.value)}
/>

<br/><br/>

<input placeholder="How did you know about this app?"
onChange={(e)=>setSource(e.target.value)}
/>

<br/><br/>

<button
style={{
position:"absolute",
bottom:"40px",
right:"40px"
}}
onClick={next}
>

Next

</button>

</div>

)

}

export default UserDetails