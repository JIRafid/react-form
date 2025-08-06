import { useState } from 'react'


function App() {
  const [formObj, setFormObj] = useState({
    fName: "",
    lName: "",
    city: "",
    gender: "" 
  });

  const inputOnChange = (property, value) => {
    setFormObj(prevObj => ({
      ...prevObj,
      [property]:  value
    }))
  }

  const formSubmit = (e) => {
    e.preventDefault();
    console.log(formObj)
  }

  return (
    <div className = "container">
      <form onSubmit={formSubmit} action="">
        <input onChange={(e) => inputOnChange("fName", e.target.value)} placeholder='firstName' value={formObj.fName} type="text" /> <br />
        
        <input onChange={(e) => inputOnChange("lName", e.target.value)} placeholder='lastName' value={formObj.lNameName} type="text" /> <br />
        
        <select onChange={(e) => inputOnChange("city", e.target.value)} value={formObj.city} name="" id="">
          <option value="">Choose City</option>
          <option value="Dhaka">Dhaka</option>
          <option value="Rangpur">Rangpur</option>
        </select> <br />
        
        
        <input onChange={() => inputOnChange("gender", "Male")} checked = {formObj.gender === "Male"} type="radio" name='gender'/>Male
        
        <input onChange={() => inputOnChange("gender", "Female")} checked = {formObj.gender === "Female"} type="radio" name='gender'/>Female <br />

        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default App
