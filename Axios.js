import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [posts, setPosts] = useState([]);

  // यह सिर्फ एक बार चलेगा (page load पर)
  useEffect(() => {
    fetchData();
  }, []); // [] = dependency array खाली है => सिर्फ पहले render पर चलेगा

  const fetchData = async () => {
    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Posts</h1>
      <button onClick={fetchData}>Refresh Data</button> {/* Reload की जगह fetch */}
      <ul>
        {posts.map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </div>
  );
}
//check ki update hua hai ya nahi
export default App;
