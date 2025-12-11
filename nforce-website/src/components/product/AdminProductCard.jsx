import { useState } from "react";

function AdminProductCard({ productId, image, title }) {
  const [isDelete, setDelete] = useState(false);
  const [isClick, setClick] = useState(false);
  const [error, setError] = useState(null);
  const handleDelete = async (id) => {
    console.log(id);
    try {
      const response = await fetch(
        `http://localhost:8080/delete/${id}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) {
        throw new Error("Response not ok!");
      }else{
        setDelete(true);
      }
    } catch (err) {
      console.error("Error deleting the product:", error);
      setError(err);
    }
  };
  return (
    <div
      className={`${
        isDelete ? "hidden" : "flex flex-col"
      } justify-center items-center h-[300px] w-[200px] bg-gray-300 rounded-md my-[50px]`}
    >
      <h1>Hello there!</h1>
      <img
        src={`http://localhost:8080/${image}`}
        alt={title}
        className="bg-white h-[100px] w-[150px]"
      />

      <p>{title}</p>
      {isClick ? (
        <div className={`${isClick ? "flex flex-col" : "hidden"} my-[10px]`}>
          <h3 className="font-bold">Are your sure?</h3>
          <div className="flex gap-2">
            <button
              className="w-[50px] h-[25px] bg-red-700 rounded-md text-white"
              onClick={() => setClick(false)}
            >
              No
            </button>
            <button className="w-[50px] h-[25px] bg-green-700 rounded-md text-white" onClick={()=>{
                handleDelete(productId);
            }}>
              Yes
            </button>
          </div>
        </div>
      ) : (
        <button
          className="disable font-bold w-[75px] bg-red-600 rounded-md text-white mx-auto"
          onClick={() => setClick(true)}
        >
          Delete
        </button>
      )}
      {error && <p className="text-red-500 mt-2">{error.message}</p>}
    </div>
  );
}

export default AdminProductCard;
