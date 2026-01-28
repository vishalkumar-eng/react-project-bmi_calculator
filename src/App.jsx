import { useState } from 'react';

function App(){
const [weight,setWeight]=useState(0);
const [height,setHeight]=useState(0);
const[bmi,setBmi]=useState('');
const[message,setMessage]=useState("");

let calcbmi=()=>{
  e.preventdefault();
  if(weight==0 || height==0){
    alert("Please enter your valid data: ")

  }
  else{
    let bmi = (weight/(height*height))*703;
    setBmi(bmi.toFixed(1));
  }
  if(bmi<25){
    setMessage('you are under weight please gain your weight ');
  }
  elseif(bmi>25 && bmi<35)
  {
    setMessage('you are healthy weight');
  }elseif
    {
    setMessage('you are overweight')
  }
  const reload = () =>{
  window.location.reload();

}
}








{
  return(
    <div>
       <div className="container">
        <h2>BMI CALCULATOR</h2>
        <form  onSubmit={calcbmi}
         action="">
          <div>
            <label htmlFor="">weight(lbs)</label>
            <input type="text" placeholder="enter your weight  :"  value={weight}
            onChange={(e)=>setWeight(e.target.value)}
            />
          </div>

         <div>
            <label htmlFor="">height(ln)</label>
            <input type="text" placeholder="enter your height  :"  value={height}
            onChange={(e)=>setHeight(e.target.value)}
            />
          </div>
          <button className="btn" type="submit" >submit</button>
          <button className="btn btn-outline" onClick={reload} type="button">reload</button>
          <div className="center">
            <h3>your bmi is : {bmi}</h3>
            <p>{message}</p>
          </div>
        </form>

       </div>





    </div>
  )
}
}

export default App;