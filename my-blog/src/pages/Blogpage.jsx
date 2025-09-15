import React, { useState } from 'react';
import axios from 'axios';
import './Blogpage.css';
import { useNavigate } from 'react-router-dom';
import Allblogpage from './Allblogpage';
import { Navigate } from 'react-router-dom';    

function Blogpage() {

const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
 const [imagePreview, setImagePreview] = useState(null);
const Navigate = useNavigate();


  // Handle file input
  const handleImageChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    setImage(file); 
    const previewURL = URL.createObjectURL(file);
    setImagePreview(previewURL);
  }
  };

  // Handle image delete
  const handleDeleteImage = () => {
    setImagePreview(null);
  };

const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      if (image) {
        formData.append("image", image); 
      }
console.log(formData);
      await axios.post("http://localhost:5000/api/Blog/myblog", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Blog saved successfully!");
      setTitle("");
      setContent("");
      setImage(null);
      setImagePreview(null);
   await(Navigate('/Allblogpage')); 

    } catch (error) {
      console.error(error);
      alert("Error saving blog");
    }
  };


  return (
    <div className="blog-container">
      <h1 className="blog-title">Welcome to Blog</h1>

      
      <form className="blog-card" onSubmit={handleSubmit}>
        {/* Title */}
        <input
          type="text"
          placeholder="Title"
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        {/* File Upload */}
        <label htmlFor="imageUpload">Upload Image:</label>
        <input
          type="file"
          id="imageUpload"
          accept="image/*"
          onChange={handleImageChange}
        />

        {/* Image Preview and Delete Button */}
        {imagePreview && (
          <div style={{ position: 'relative' }}>
            <img src={imagePreview} alt="Preview" className="image-preview" />
            <button
              type="button" 
              onClick={handleDeleteImage}
              style={{
                position: 'absolute',
                top: 10,
                right: 10,
                backgroundColor: 'red',
                color: 'white',
                border: 'none',
                padding: '5px 10px',
                cursor: 'pointer',
              }}
            >
              Delete
            </button>
          </div>
        )}

        {/* Blog content */}
        <textarea
          placeholder="Write your blog content here..."
          rows="10"
          value={content} 
          onChange={(e) => setContent(e.target.value)}
          required
        />

        {/*  Submit button inside form */}
        <button type="submit" className="submit-button">
          Submit
        </button>
      </form>
    </div>
  );
}

export default Blogpage;
