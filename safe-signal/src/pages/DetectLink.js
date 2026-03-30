import { useState } from "react"

function DetectLink(){

const [link,setLink] = useState("")

function checkLink(){

if(
link.includes("bit.ly") ||
link.includes("tinyurl") ||
link.includes("free") ||
link.includes("win")
){

alert("⚠ This link may be suspicious")

}else{

alert("This link looks safe")

}

}

return(

<div style={{textAlign:"center",marginTop:"200px"}}>

<h1>LINK CHECK</h1>

<input
placeholder="Paste link here"
onChange={(e)=>setLink(e.target.value)}
/>

<br/><br/>

<button onClick={checkLink}>
Check Link
</button>

</div>

)

}

export default DetectLink