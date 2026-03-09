import { useEffect, useState } from "react";
import axios from "axios";
import Message from "./Message";
function App() {
  const [counter, setCounter] = useState(0);
  const [userid, setUserId] = useState("");
  function handlecounter() {
    setCounter(counter + 1);
  }
 
  useEffect(() => {
    const fetchUserId = async () => {
      try {
        const response = await axios.get('http://localhost:3000/users');
        setUserId(response.data.userid);
      } catch (error) {
        console.error('Error fetching user ID:', error);
      }
    };

    fetchUserId();
  }, []);

  return (
    <div>
      <h1>Hello World</h1>
      <button onClick={handlecounter}>Counter {counter}</button>
      <Message userid={123456} />
    </div>
  );
}
export default App;