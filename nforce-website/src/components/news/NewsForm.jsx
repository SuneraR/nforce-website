import { useState } from "react";
import axios from "axios";

function NewsForm() {
  const [formData, setFormData] = useState({
    newsImage: null,
    title: "",
    subTitle: "",
    date: "",
    time: "",
    venue: "",
    message: "",
  });
  const [message, setMessage] = useState("");

  const onChange = (e) => {
    if (e.target.name === "newsImage") {
      setFormData({ ...formData, [e.target.name]: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append("title", formData.title);
    form.append("subTitle", formData.subTitle);
    form.append("date", formData.date);
    form.append("time", formData.time);
    form.append("venue", formData.venue);
    form.append("message", formData.message);
    form.append("newsImage", formData.newsImage);

    try {
      const res = await axios.post(
        "http://localhost:8080/addnews/upload",
        form,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log("Server response:", res.data);
      // Check if res.data and res.data.message exist
      if (res.data && res.data.message) {
        setMessage(res.data.message);
      } else {
        setMessage("File uploaded successfully.");
      }
    } catch (err) {
      if (
        err.response &&
        err.response.data &&
        typeof err.response.data.message === "string"
      ) {
        setMessage(err.response.data.message);
      } else {
        setMessage("An error occurred during the file upload.");
      }
    }
  };

  return (
    <div className="bg-gray-400 rounded-md p-[50px] ">
      <form
        onSubmit={onSubmit}
        className="flex flex-col gap-2 justify-center items-left"
      >
        <div>
          <label className="font-semibold ">Title </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            className="rounded-md"
            onChange={onChange}
            required
          />
        </div>
        <div>
          <label className="font-semibold ">SubTitle </label>
          <input
            type="text"
            name="subTitle"
            value={formData.subTitle}
            className="rounded-md h-[75px]"
            onChange={onChange}
            required
          />
        </div>
        <div>
          <label className="font-semibold ">Date </label>
          <input
            type="text"
            name="date"
            value={formData.date}
            className="rounded-md h-[75px]"
            onChange={onChange}
            required
          />
        </div>
        <div>
          <label className="font-semibold ">Time </label>
          <input
            type="text"
            name="time"
            value={formData.time}
            className="rounded-md"
            onChange={onChange}
            required
          />
        </div>
        <div>
          <label className="font-semibold ">Venue </label>
          <input
            type="text"
            name="venue"
            value={formData.venue}
            className="rounded-md"
            onChange={onChange}
            required
          />
        </div>
        <div>
          <label className="font-semibold ">Message </label>
          <input
            type="text"
            name="message"
            value={formData.message}
            className="rounded-md"
            onChange={onChange}
            required
          />
        </div>
        <div>
          <label className="font-semibold ">News Image</label>
          <input type="file" name="newsImage" onChange={onChange} required />
        </div>
        <button
          type="submit"
          className="bg-green-500 font-bold text-white h-[50px]"
        >
          Upload Product
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default NewsForm;
