import { useNavigate } from "react-router-dom"

function Language(){

const navigate = useNavigate()

function selectLanguage(lang){

localStorage.setItem("language",lang)

navigate("/welcome")

}

return(

<div style={{textAlign:"center",marginTop:"200px"}}>

<h1>Select Language</h1>

<button onClick={()=>selectLanguage("english")}>English</button>
<button onClick={()=>selectLanguage("hindi")}>Hindi</button>
<button onClick={()=>selectLanguage("kannada")}>Kannada</button>
<button onClick={()=>selectLanguage("tamil")}>Tamil</button>
<button onClick={()=>selectLanguage("telugu")}>Telugu</button>

</div>

)

}

export default Language