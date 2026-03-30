import { useLocation,useNavigate } from "react-router-dom"

function Result(){

const navigate = useNavigate()

const location = useLocation()

const result = location.state?.result

return(

<div style={{textAlign:"center",marginTop:"200px"}}>

<h1>DETECTED RESULT</h1>

<h2>{result}</h2>

<br/>

{result==="SCAM" &&

<button onClick={()=>navigate("/support")}>
Need Support?
</button>

}

<br/><br/>

<button onClick={()=>navigate("/home")}>
Back to Home
</button>

</div>

)

}

export default Result