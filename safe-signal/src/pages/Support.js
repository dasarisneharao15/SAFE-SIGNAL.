import shinchan from "../images/shinchan.png"
import { useNavigate } from "react-router-dom"

function Support(){

const navigate = useNavigate()

return(

<div style={{textAlign:"center",marginTop:"150px"}}>

<h1>SUPPORT</h1>

<p>Everything will be alright. Don't worry.</p>

<img src={shinchan} style={{width:"200px"}}/>

<br/><br/>

<button onClick={()=>navigate("/rating")}>
Continue
</button>

</div>

)

}

export default Support