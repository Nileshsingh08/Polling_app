import { useEffect, useState } from "react";
import axios from "axios";

export default function ViewResult() {
  const [poll, setPoll] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:3000/polls/fetch");

        if (mounted) {
          setPoll(res.data);
        }
      } catch (err) {
        if (mounted) {
          setError(err?.response?.data?.error || "Error in fetching Poll");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;
  if (!poll) return <div>No Poll found</div>;

  const {
    question,
    option1,
    option2,
    option3,
    option4,
    option1Votes,
    option2Votes,
    option3Votes,
    option4Votes,
    option1Percentage,
    option2Percentage,
    option3Percentage,
    option4Percentage
  } = poll;

  return (
    <div>
      <h2>Poll Results</h2>

      <h3>{question}</h3>

      <div style={{ marginTop: "25px" }}>
        {/* OPTION 1 */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span><b>{option1}</b></span>
            <span>{option1Percentage}% ({option1Votes} votes)</span>
          </div>

          <div style={{ background: "#eee", height: "8px", borderRadius: "4px", marginTop: "5px" }}>
            <div
              style={{
                height: "100%",
                width: `${option1Percentage}%`,
                background: "#1e73be",
                borderRadius: "4px"
              }}
            ></div>
          </div>
        </div>

        {/* OPTION 2 */}
        <div style={{ marginTop: "15px" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span><b>{option2}</b></span>
            <span>{option2Percentage}% ({option2Votes} votes)</span>
          </div>

          <div style={{ background: "#eee", height: "8px", borderRadius: "4px", marginTop: "5px" }}>
            <div
              style={{
                height: "100%",
                width: `${option2Percentage}%`,
                background: "#1e73be",
                borderRadius: "4px"
              }}
            ></div>
          </div>
        </div>

        {/* OPTION 3 */}
        <div style={{ marginTop: "15px" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span><b>{option3}</b></span>
            <span>{option3Percentage}% ({option3Votes} votes)</span>
          </div>

          <div style={{ background: "#eee", height: "8px", borderRadius: "4px", marginTop: "5px" }}>
            <div
              style={{
                height: "100%",
                width: `${option3Percentage}%`,
                background: "#1e73be",
                borderRadius: "4px"
              }}
            ></div>
          </div>
        </div>

        {/* OPTION 4 */}
        <div style={{ marginTop: "15px" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span><b>{option4}</b></span>
            <span>{option4Percentage}% ({option4Votes} votes)</span>
          </div>

          <div style={{ background: "#eee", height: "8px", borderRadius: "4px", marginTop: "5px" }}>
            <div
              style={{
                height: "100%",
                width: `${option4Percentage}%`,
                background: "#1e73be",
                borderRadius: "4px"
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
