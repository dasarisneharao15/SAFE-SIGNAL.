import { useNavigate } from "react-router-dom"

function Welcome(){

const navigate = useNavigate()

return(

<div style={{textAlign:"center",marginTop:"200px"}}>

<h1>Welcome to Safe Signal</h1>

<p>Your digital scam protection system</p>

<button
style={{
position:"absolute",
bottom:"40px",
right:"40px"
}}
onClick={()=>navigate("/login")}
>

Get Started

</button>

</div>

)

}

export default Welcome