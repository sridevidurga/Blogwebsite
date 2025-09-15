const express = require('express');
const mongoose = require('mongoose');
const Router = require('./RouterAll/Router');
const BlogRouter = require('./RouterAll/blogRouter');
const LoginRouter = require('./RouterAll/LoginRouter');
const cors = require('cors');
// const Login = require('./Module/Login');

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use('/api/Auth', Router);
app.use('/api/Blog', BlogRouter);
app.use('/api/Login',LoginRouter);







mongoose.connect('mongodb://127.0.0.1:27017/myDatabase', {
    // useNewUrlParser: true,
    // useUnifiedTopology: true
})
.then(() => console.log(' MongoDB Connected'))
.catch(err => console.error(' Connection Error:', err));

app.get('/', (req, res) => {
    res.send('MongoDB connection success!');
});

app.listen(5000, () => {
    console.log(' Server running on port 5000');
});
