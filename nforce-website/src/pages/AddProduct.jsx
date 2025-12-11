import { useEffect, useState } from "react";
import AdminProductCard from "../components/product/AdminProductCard";
import ProductForm from "../components/product/ProductForm";

function AddProduct() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:8080/admin/users");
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
    <div className="mx-auto">
      <ProductForm />
      <div className="flex flex-wrap gap-7">
        {data &&
          data.map((product) => (
            <AdminProductCard
              key={product._id}
              productId={product._id}
              image={product.productimage}
              title={product.name}
            />
          ))}
      </div>
    </div>
  );
}

export default AddProduct;
