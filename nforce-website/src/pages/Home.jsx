import React, { useEffect, useState } from "react";
import Message from "../components/home/Message.jsx";
import SubClub from "../components/home/SubClub.jsx";
import Welcome from "../components/home/Welcome.jsx";
import News from "../components/home/News.jsx";

const Home = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:8080/admin/news");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const result = await response.json();
        setData(result);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Empty dependency array means this useEffect runs once when the component mounts

  if (loading) {
    return (
      <div>
        <Welcome />
        <div>Loading...</div>
        <SubClub />
        <Message />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <Welcome />
        <div>Error: {error.message}</div>
        <SubClub />
        <Message />
      </div>
    );
  }
  return (
    <div>
      <Welcome />
      {
        data&&data.map((item)=>(
          <News key={item.id} title={item.title} subTitle={item.subTitle} date={item.date} time={item.time} venue={item.venue} message={item.message} image={item.image} />
        
        ))
      }
      <SubClub />
      <Message />
    </div>
  );
};

export default Home;
