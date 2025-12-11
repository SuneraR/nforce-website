import AdminNews from "../components/news/AdminNews";
import NewsForm from "../components/news/NewsForm";
import { useState, useEffect } from "react";

function AddNews() {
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
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  return (
    <div className="flex flex-col mx-auto">
      <NewsForm />
      <div className="flex flex-wrap justify-center gap-7">
        {data &&
          data.map((item) => (
            <AdminNews
            key={item._id}
            newsId={item._id}
            image={item.image}
            title={item.title}
          />
          ))}
      </div>
    </div>
  );
}

export default AddNews;
