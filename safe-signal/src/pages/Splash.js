import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import logo from "../images/logo.png"

function Splash(){

const navigate = useNavigate()

useEffect(()=>{

setTimeout(()=>{

navigate("/language")

},2000)

},[])

return(

<div style={{textAlign:"center",marginTop:"200px"}}>

<img src={logo} style={{width:"150px"}}/>

<h1>Safe Signal</h1>

</div>

)

}

export default Splash