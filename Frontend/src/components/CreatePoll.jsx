import {useState} from 'react'
import axios from 'axios'

export default function CreatePoll() {
const [form,setForm] =useState({
    Question : "",
    Option1 : "",
    Option2 : "",
    Option3 : "",
    Option4 : ""
    });

const [error, setError] = useState("");
const [success, setSuccess] = useState(false);


async function handleSubmit(e){
    e.preventDefault();
    if(!form.Question.trim() || !form.Option1.trim() || !form.Option3.trim() || !form.Option4.trim()){
        setError("Please fill in all the fields")
        return;
    }
    try{
        console.log(form);
        const res = await axios.put("http://localhost:3000/polls/create", form);
        console.log(res);
        setSuccess(res.data.message);
    //     setForm({
    //     Question: "",
    //     Option1: "",
    //     Option2: "",
    //     Option3: "",
    //     Option4: ""
    //   });

    }catch (err) {
      setError(err?.response?.data?.error || "Something went wrong");
    }

}

function handleChange(e){
    setForm({...form,[e.target.name]: e.target.value});

 };

  return (
    <div>
        {error && (
        <p style={{ color: "red", marginBottom: "10px" }}>
          {error}
        </p>
      )}

      {success && (
        <p style={{ color: "green", marginBottom: "10px" }}>
          {success}
        </p>
      )}
      <h2>Create Poll</h2>
      <form onSubmit={handleSubmit}>
      <label>Question:</label>
      <input type="text" name = "Question" onChange={handleChange} value={form.Question||""} placeholder="Enter question..." />
      <div className="grid-2" style={{ marginTop: "15px" }}>
        <input type="text" name = "Option1" onChange={handleChange} value={form.Option1||""} placeholder="Option 1" />
        <input type="text" name = "Option2" onChange={handleChange} value={form.Option2||""} placeholder="Option 2" />
        <input type="text" name = "Option3" onChange={handleChange} value={form.Option3||""} placeholder="Option 3" />
        <input type="text" name = "Option4" onChange={handleChange} value={form.Option4||""} placeholder="Option 4" />
      </div>

      <button>Create Poll</button>
      </form>
    </div>
  );
}
