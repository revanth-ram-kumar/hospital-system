import React from 'react';
import {Link,useNavigate} from 'react-router-dom';
function NotFound(){
    const navigate=useNavigate();   
    return(
        <div>
            <h1>Page Not found 404 error</h1>
            {/* <Link to="/"><button>HomePage</button></Link> */}
            <button onClick={()=>navigate("/")}>HomePage</button>
        </div>
    )
}
export default NotFound