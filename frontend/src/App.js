import './App.css';
import {BrowserRouter,Routes,Route,Link} from 'react-router-dom'
import { useState , useEffect} from 'react';
function Home()
{
   const [patient,setPatient]= useState([]) ;
   const [editId,setEditId]= useState([]) ;
   const [FormData,setFormData]= useState({name:"",age:"",gender:"",diagnosis:""});

   useEffect(() =>
   {
    const api = async () =>
  {
    try
    {
     const response = await fetch(`http://localhost:8001/patient/view`);
     if(!response.ok)
     {
      throw new Error(`Http error ! status :${response.status}`);
     }
     const data=await response.json();
     setPatient(data.data);
    }
    catch(error)
    {
      console.error("Error fectching while displaying data",error);
    }
  };
  api();
   },[]);
const startEdit = (item) =>
{
  setEditId(item._id);
  setFormData({...item}); 
}
const handleChange =(e) =>
{
  const {name,value}=e.target;

  if(name === "age" && value >50)
  {
    alert("Age cannot be more than 50 years");
    return;
  }
  setFormData(prev=>({...prev,[name]:value}));
};

   const  submit_data = async () =>
   {
try {
    const responseUpdate= await fetch(`http://localhost:8001/patient/update/${editId}`,{
      method:"PATCH",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(FormData)
    });
    if(!responseUpdate.ok)
      {
        throw new Error(`Http error ! status:${responseUpdate.status}`)
      } 
      const Updatedata=await responseUpdate.json();
      setPatient(patient.map(p =>p._id === editId? Updatedata.data : p));
      setEditId(null);
      alert("Patient updated successfully");
    }
catch(error)
{
console.error("Error fetching while updation",error);
alert("Updation failed");
}
   }
  
   const handleDel = async(id) =>
   {
    if(!window.confirm("Are you sure to delete this patient?"))
    return;
    try{
    const deleteapi=await fetch(`http://localhost:8001/patient/delete_pat/${id}`,
      {
        method:"DELETE"
      }
    );
    if(!deleteapi.ok)
    {
      throw new Error(`http error!status ${deleteapi.status}`);

    }
    setPatient(patient.filter(p=>p._id !== id));
    alert("Patient deleted successfully");
  }
  catch(error)
   {
    console.error("Error deleting patient",error);
    alert(" deleted failure");
   }
}
  return( 
   <div>
    <h1>Patient List</h1>
   <table className='patient-table'>
  <thead>
    <tr>
      <th>Name</th>
      <th>Age</th>
      <th>Gender</th>
      <th>Diagnosis</th>
      <th>Options</th>
    </tr>
  </thead>
       <tbody>
        {
        patient.map((item)=>(
          <tr key={item._id}>
            {editId === item._id ? (
               <>
             <td><input name="name" value={FormData.name} onChange={handleChange}/></td> 
             <td><input name="age" value={FormData.age} onChange={handleChange} /></td> 
             <td>
               <select name='gender' value={FormData.gender} onChange={handleChange}>
                <option value="Male">Male</option> 
                <option value="Female">Female</option>
                <option value="Other">Other</option>
               </select>
             </td>
             <td>
               <select name="diagnosis" value={FormData.diagnosis} onChange={handleChange}>
                <option value="Fever">Fever</option>
                <option value="Cough">Cough</option>
                <option value="Asthma">Asthma</option>
                <option value="Thyroid">Thyroid</option>
               </select>
             </td>
             <td>
              <button onClick={submit_data}>Save</button>
             </td>
   
               </>

            ) : (
              <>
             <td>{item.name}</td> 
             <td>{item.age}</td> 
             <td>{item.gender}</td>
             <td>{item.diagnosis}</td>
             <td>
              <button onClick={()=>startEdit(item)}>Edit</button>
              <button onClick={()=>handleDel(item._id)}>Delete</button>
             </td>
             </>
            )}
          </tr>
            
            
        ))
        }
       </tbody>   
   </table>
   </div>
    );
}
function Add()
{
const [formData,setFormData]=useState({name:"",age:"",gender:"",diagnosis:""})

const handleChange = (e) =>
{
  const {name,value}=e.target;
setFormData(prev=>({...prev,[name]:value}));
}

const handleSubmit= async(e)=>
{
  e.preventDefault();
  try{
const response=await fetch("http://localhost:8001/patient/add",
{
  method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(formData)
});
if(!response.ok)
throw new Error(`Http error while insertion ${response}`);

const data=await response.json();
console.log(data);
alert("Patient added successfully");
  }
  catch(error)
  {
console.error("Error adding patient",error);
alert("Failed to add patient");
  }
}; 
  return(
   <div>
      <fieldset>
       <form action="#" method="get"  onSubmit={handleSubmit}>
        <label for="name">Name</label>
        <input type="text" name="name" value={formData.name} onChange={(e)=>handleChange(e)}></input>              

        <label for="age">Age</label>  
        <input type="number" name="age" value={formData.age} onChange={(e)=>handleChange(e)}></input>
  
        <label for="gender">Gender</label>
         <select name="gender" value={formData.gender} onChange={(e)=>handleChange(e)}> 
         <option value="Male">Male</option>
         <option value="Female">Female</option>     
         <option value="Other">Other</option>
         </select>

         <label for="diagnosis">Diagnosis</label>
         <select name="diagnosis" value={formData.diagnosis} onChange={(e)=>handleChange(e)}>
         <option value="Fever">Fever</option>
        <option value="Cough">Cough</option>
         </select>

         <button type="submit" value="submit">Submit</button>
        </form>
      </fieldset>
   </div>
  );
}
function App() {
  return (
   <BrowserRouter>
    <nav>
      <Link to ="/">Home</Link>
      <Link to ="/Add">Add</Link>
    </nav>
   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/Add" element={<Add/>}></Route>
   </Routes>
   </BrowserRouter>
  );
}

export default App;
