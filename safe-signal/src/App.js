import { BrowserRouter, Routes, Route } from "react-router-dom"

import Splash from "./pages/Splash"
import Language from "./pages/Language"
import Welcome from "./pages/Welcome"
import Login from "./pages/Login"
import SecretCode from "./pages/SecretCode"
import UserDetails from "./pages/UserDetails"
import Home from "./pages/Home"
import DetectPhone from "./pages/DetectPhone"
import DetectEmail from "./pages/DetectEmail"
import DetectMessage from "./pages/DetectMessage"
import DetectLink from "./pages/DetectLink"
import Result from "./pages/Result"
import Support from "./pages/Support"
import Rating from "./pages/Rating"

function App() {

return (

<BrowserRouter>

<Routes>

<Route path="/" element={<Splash />} />
<Route path="/language" element={<Language />} />
<Route path="/welcome" element={<Welcome />} />
<Route path="/login" element={<Login />} />
<Route path="/code" element={<SecretCode />} />
<Route path="/details" element={<UserDetails />} />
<Route path="/home" element={<Home />} />

<Route path="/detect-phone" element={<DetectPhone />} />
<Route path="/detect-email" element={<DetectEmail />} />
<Route path="/detect-message" element={<DetectMessage />} />
<Route path="/detect-link" element={<DetectLink />} />

<Route path="/result" element={<Result />} />
<Route path="/support" element={<Support />} />
<Route path="/rating" element={<Rating />} />

</Routes>

</BrowserRouter>

)

}

export default App