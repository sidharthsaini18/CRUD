import { use, useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [form, setForm] = useState({
    fullname: "",
    email: "",
  });
  const [users, setUsers] = useState([]);
  const [editId,setEditId]=useState(null)

  const fetchUserData = async () => {
    const res = await axios.get("http://localhost:5000/crud");
    setUsers(res.data);
  };

  const handleUpdate=(user)=>{
  setForm({
    fullname:user.fullname,
    email:user.email
  })
  setEditId(user._id)
  }
  const handleDelete=async(id)=>{
    try{
      const{data}= await axios.delete(`http://localhost:5000/crud/${id}`)
      alert(data.message)
    }
    catch(err){
      alert(err)
    }
    fetchUserData()
  }

  useEffect(() => {
    fetchUserData();
  }, []);
  const handleSubmit = async (e) => {
  
    try {
        e.preventDefault();
      if(editId){
//  updatating 
     const{data}=await axios.put(`http://localhost:5000/crud/${editId}`,form)
     setEditId(null)
     alert(data.message)
      }
      else{ 
        // creating user
   const { data } = await axios.post("http://localhost:5000/crud", form);
      alert(data.message);
      }
      
    } catch (err) {
      alert(err.message);
    }
    fetchUserData()
    setForm({ fullname: "", email: "" });
  };
  return (
    <>
      <div className="text-4x1 bg-indigo-400 text-center py-3">CRUD</div>
      <div>
        <form onSubmit={handleSubmit}>
          <div className="my-3 mx-2">
            <input
              className="border w-full rounded py-3"
              type="text"
              name="fullname"
              placeholder="ENTER YOU NAME"
              value={form.fullname}
              onChange={(e) => setForm({ ...form, fullname: e.target.value })}
            ></input>
          </div>
          <div className="my-3 mx-2">
            <input
              className="w-full border py-3 rounded"
              name="email"
              type="email"
              placeholder="ENTER YOU Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            ></input>
          </div>
          <div className="my-3 mx-2">
            <button className="py-3 px-5 bg-blue-400 rounded hover:bg-blue-700" type="submit">
              {editId?"Update":"Save"}
            </button>
          </div>
        </form>
        <div className="my-5">
          <table className="w-full">
            <thead>
              <tr>
                <th className="border">Name</th>
                <th className="border">Email</th>
                <th colSpan={2} className="border">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr className="" key={user._id}>
                  <td className="border p-4 text-center">{user.fullname}</td>
                  <td className="border p-4 text-center">{user.email}</td>
                  <td className="border p-4 text-center"><button onClick={()=>handleUpdate(user)} className="border p-2 rounded bg-blue-500 text-white hover:bg-blue-900">Edit</button></td>
                  <td className="border p-4 text-center"><button onClick={()=>handleDelete(user._id)} className="border p-2 rounded bg-red-500 text-white hover:bg-red-900">Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};
export default App;
