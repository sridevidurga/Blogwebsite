const Blog = require('../Module/Blog');

const BlogController = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content || !req.file) {
      return res.status(400).json({ message: "Title, content, and image are required" });
    }

    const newBlog = new Blog({
      title,
      content,
      image: {
        data: req.file.buffer,
        contentType: req.file.mimetype
      }
    });

    await newBlog.save();

    res.status(201).json({
      message: "Blog created successfully",
      blog: newBlog
    });

  } catch (error) {
    console.error('Blog Error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find();
console.log('Fetched blogs:', blogs);
    const blogsWithImages = blogs.map(blog => ({
      _id: blog._id,
      title: blog.title,
      content: blog.content,

      image: blog.image.data
        ? `data:${blog.image.contentType};base64,${blog.image.data.toString('base64')}`
        : null
    }));

    res.json(blogsWithImages);
  } catch (error) {
    console.error('Fetch Error:', error);
    res.status(500).json({ message: 'Error fetching blogs' });
  }
};


module.exports = {BlogController,getAllBlogs};
