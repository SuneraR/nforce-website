import  { useState } from 'react';
import axios from 'axios';



function ProductForm() {
    
        const [formData, setFormData] = useState({
        productImage: null,
        qrImage: null,
        name: '',
        description: '',
        features: '',
        price: '',
      });
      const [message, setMessage] = useState('');
    
      const onChange = (e) => {
        if (e.target.name === 'productImage' || e.target.name === 'qrImage') {
          setFormData({ ...formData, [e.target.name]: e.target.files[0] });
        } else {
          setFormData({ ...formData, [e.target.name]: e.target.value });
        }
      };
    
      const onSubmit = async (e) => {
        e.preventDefault();
        const form = new FormData();
        form.append('productImage', formData.productImage);
        form.append('qrImage', formData.qrImage);
        form.append('name', formData.name);
        form.append('description', formData.description);
        form.append('features', formData.features);
        form.append('price', formData.price);
    
        try {
          const res = await axios.post('http://localhost:8080/addproduct/upload', form, {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          });
          setMessage(res.data.message);
        } catch (err) {
          if (err.response && err.response.data && typeof err.response.data.message === 'string') {
            setMessage(err.response.data.message);
          } else {
            setMessage('An error occurred during the file upload.');
          }
        }
      };
    
      return (
        <div className="bg-gray-400 rounded-md p-[50px] ">
          <form onSubmit={onSubmit} className="flex flex-col gap-2 justify-center items-left">
            <div>
              <label className="font-semibold ">Name </label>
              <input type="text" name="name" value={formData.name} className="rounded-md" onChange={onChange} required />
            </div>
            <div>
              <label className="font-semibold ">Description </label>
              <input type="text" name="description" value={formData.description} className="rounded-md h-[75px]" onChange={onChange} required />
            </div>
            <div>
              <label className="font-semibold ">Features </label>
              <input type="text" name="features" value={formData.features} className="rounded-md h-[75px]" onChange={onChange} required />
            </div>
            <div>
              <label className="font-semibold ">Price </label>
              <input type="number" name="price" value={formData.price} className="rounded-md" onChange={onChange} required />
            </div>
            <div>
              <label className="font-semibold ">Product Image</label>
              <input type="file" name="productImage" onChange={onChange} required />
            </div>
            <div>
              <label className="font-semibold ">QR Image</label>
              <input type="file" name="qrImage" onChange={onChange} required />
            </div>
            <button type="submit" className="bg-green-500 font-bold text-white h-[50px]" >Upload Product</button>
          </form>
          {message && <p>{message}</p>}
        </div>
      );
}

export default ProductForm;