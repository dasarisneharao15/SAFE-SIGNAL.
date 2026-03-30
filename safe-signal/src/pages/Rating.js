import { useState } from "react"

function Rating(){

const [rating,setRating] = useState(0)

function submitRating(){

alert("Thank you for rating our app ⭐")

}

return(

<div style={{textAlign:"center",marginTop:"200px"}}>

<h1>Rate Your Experience</h1>

<p>How was your experience with Safe Signal?</p>

<br/>

<div>

<button onClick={()=>setRating(1)}>⭐</button>
<button onClick={()=>setRating(2)}>⭐⭐</button>
<button onClick={()=>setRating(3)}>⭐⭐⭐</button>
<button onClick={()=>setRating(4)}>⭐⭐⭐⭐</button>
<button onClick={()=>setRating(5)}>⭐⭐⭐⭐⭐</button>

</div>

<br/>

<p>Your Rating: {rating} ⭐</p>

<br/>

<button onClick={submitRating}>
Submit Rating
</button>

</div>

)

}

export default Rating