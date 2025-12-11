import AddProduct from "./AddProduct";
import { Routes, Route,Link } from 'react-router-dom';
import AddNews from "./AddNews";
import Title from "../components/Title";
const AdminPanel = () => {
  return(
<div className="flex flex-col justify-center mx-auto px-[50px]">
      <Title Heading="Admin Panel"/>
      <nav className="w-full bg-gray-500 mb-[50px] rounded-md">
        <ul className="flex justify-center gap-8 text-[15px] font-bold text-white ">
          <li className="hover:text-red-700">
            <Link to="product">Add Product</Link>
          </li>
          <li className="hover:text-red-700">
            <Link to="news">Add News</Link>
          </li>
          {/* Add more links as needed */}
        </ul>
      </nav>
      <Routes>
        <Route path="product" element={<AddProduct />} />
        <Route path="news" element={<AddNews />} />
      </Routes>
    </div>
  );
};

export default AdminPanel;
