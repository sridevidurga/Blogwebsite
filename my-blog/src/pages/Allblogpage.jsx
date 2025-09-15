import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Allblogpage.css';

function Allblogpage() {
  const [blogs, setBlogs] = useState([]);
  const [loading ,setLoading]=useState(false)

  useEffect(() => {
  setLoading(true);
  axios.get('http://localhost:5000/api/Blog/myblog')
    .then(res => {
      setBlogs(res.data);
      setLoading(false);})
     .catch(err => {
      console.error('Error fetching blogs:', err);
      setLoading(false);
    });
}, []);

if(loading){
  return <p>Loading Blogs...</p>
}

  return (
    <div className="blog-list">
      <h2 className="heading">All Blogs</h2>
      {blogs.map((blog, index) => (
        <div 
          className={`blog-row ${index % 2 === 1 ? 'reverse' : ''}`} 
          key={blog._id}
        >
          {blog.image && (
            <div className="blog-image">
              <img
                src={blog.image || '/placeholder.jpg'}
                alt={blog.title}
              />
            </div>
          )}
          <div className="blog-content">
            <h3>{blog.title}</h3>
            <p>{blog.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Allblogpage;
