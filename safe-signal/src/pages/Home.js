import { useNavigate } from "react-router-dom"

function Home(){

const navigate = useNavigate()

const name = localStorage.getItem("name")

return(

<div style={{display:"flex",height:"100vh"}}>

{/* LEFT PROFILE */}

<div style={{
width:"25%",
background:"#f0f0f0",
padding:"20px"
}}>

<h2>PROFILE</h2>

<p>Name: {localStorage.getItem("name")}</p>
<p>Phone: {localStorage.getItem("phone")}</p>
<p>Email: {localStorage.getItem("email")}</p>
<p>City: {localStorage.getItem("city")}</p>

</div>

{/* RIGHT OPTIONS */}

<div style={{
width:"75%",
padding:"40px"
}}>

<h2>

Hey {name}! Did you run into any hassle again?

</h2>

<p>
(Choose the option below and we will help you clear it out)
</p>

<br/>

<button onClick={()=>navigate("/detect-phone")}>
Phone Number
</button>

<br/><br/>

<button onClick={()=>navigate("/detect-email")}>
Email
</button>

<br/><br/>

<button onClick={()=>navigate("/detect-message")}>
Message
</button>

<br/><br/>

<button onClick={()=>navigate("/detect-link")}>
Links
</button>

<br/><br/>

<button onClick={()=>navigate("/detect-message")}>
Other
</button>

</div>

</div>

)

}

export default Home