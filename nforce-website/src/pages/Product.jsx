import React,{useState,useEffect} from "react";
import { motion } from "framer-motion";
import ProductsCard from "../components/product/ProductsCard.jsx";
import Title from "../components/Title.jsx";


const Product = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:8080/admin/users');
        if (!response.ok) {
          throw new Error('Network response was not ok');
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
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }
  return (
    <div className="flex flex-col max-w-[1440px] w-full mx-auto px-[50px] gap-[20px]">
      <Title Heading="Merchandise"/>
      <div className="flex flex-wrap gap-10">
        {data.map((item) => (

          <ProductsCard key={item.id} name={item.name} price={item.price} features={item.festures} image={item.productimage} qrImage={item.productqr} />
        ))}
        

      </div>
    </div>
  );
};

export default Product;
