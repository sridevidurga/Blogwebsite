const Auth= require('../Module/Auth');


const RegisterController =  async (req, res)=>{
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }


        const existingUser = await Auth.findOne({email});
        if (existingUser) {
            
            return  res.status(400).json({ message: "User already exists" });
        }

const newUser =new Auth({name,email,password});
await newUser.save();
        return res.status(201).json({ message: "User registered successfully" });

        
    } catch (error) {
        
         console.error(' Register Error:', error);
        res.status(500).json({ message: 'Server error' });
    }




    
}

module.exports =  RegisterController ;