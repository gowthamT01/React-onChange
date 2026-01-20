import {useState} from 'react'

  
function Login() {
     const [pwd1,setPwd1]=useState("");
      const [pwd2,setPwd2]=useState("");
const [same,setSame]=useState(true);
      function handlePwd1Change(event) {
        setPwd1(event.target.value);
        console.log(event.target.value)

      }
      
      function handlePwd2Change(event) {
        setPwd2();
  if(pwd1==event.target.value){
        setSame(true);
    }
    else{
        setSame(false);
    }
      }

   
  return (
 
    <>
    <form className="my-5" style={{width:"50%",margin:"auto"}}>
  <div className="mb-3">
    <label className="form-label">Email address</label>
    <input type="email" className="form-control"   />
    </div>
  <div className="mb-3">
    <label  className="form-label">Password</label>
    <input  type="password" className="form-control" value={pwd1} onChange={handlePwd1Change}/>
  </div> <div className="mb-3">
    <label  className="form-label"> Re Password</label>
    <input type="password" className="form-control" value={pwd2} onChange={handlePwd2Change}/>
  </div>
  <div className="mb-3 form-check">
    <input type="checkbox"  className="form-check-input" />
    <label className="form-check-label"  >I Agree</label>
  </div>

{!same&& <p>Password dont match</p>}
  <button type="submit" className="btn btn-info">Create Account</button>
</form>

    </>
  )
}

export default Login
