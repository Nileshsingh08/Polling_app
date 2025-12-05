import {useState, useEffect} from 'react'
import axios from 'axios'

    
export default function RegisterVote() {
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [poll, setPoll] = useState(null);
    const [loading,setLoading] = useState(null);

    useEffect(()=>{
        let mounted = true
        async function load(){
        try{
        setLoading(true);
        const res = await axios.get("http://localhost:3000/polls/fetch");
        if(mounted) setPoll(res.data)
        }catch(err){
            if(mounted) setError(err?.response?.data?.error || "Error in fetching Poll");
        }finally{
            if(mounted){
                setLoading(false)
            }
        }
    }
        load();
        ()=>{
            mounted = false;
        
    }
        
    },[])


  
async function handleClick(selectedOption) {
    if(!poll) return
    setError("");
    setSubmitting(true);
    try{
        const selected = await axios.patch("http://localhost:3000/polls/updateVotes",{selectedOption})
        
        const res = await axios.get("http://localhost:3000/polls/fetch");
        setPoll(res.data);

    }catch(err){
        setError(err?.response?.data?.error);
    }
    finally{
    setSubmitting(false);
    }
}
if(loading) return <div>Loading...</div>
if(!poll) return <div>No Poll found</div>
const { question, option1, option2, option3, option4 } = poll;
  return (
    <div>
      <h2>Register Vote</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <h3>{question}</h3>

      <div className="grid-2" style={{ marginTop: "20px" }}>
        <button
          onClick={() => handleClick("option1")}
          disabled={submitting}
        >
          {option1}
        </button>
        <button
          onClick={() => handleClick("option2")}
          disabled={submitting}
        >
          {option2}
        </button>
        <button
          onClick={() => handleClick("option3")}
          disabled={submitting}
        >
          {option3}
        </button>
        <button
          onClick={() => handleClick("option4")}
          disabled={submitting}
        >
          {option4}
        </button>
      </div>

      {submitting && <p>Submitting vote...</p>}
    </div>
  );
}