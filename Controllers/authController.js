const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require("uuid");
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config');
const { writeAll, readAll } = require('../utils/file');

function register (req, res) {
    console.log('User Registration Route');
    const {name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
        return res.status(400).json({message: 'missing required fields'});
    }
    
    const users = readAll('users.json');
    if(!users) users=[];
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }
    const hashedPassword = bcryptjs.hashSync(password, 10);
    const newUser = {
        id: uuidv4(),
        name,
        email,
        password: hashedPassword,
        role
    };
    users.push(newUser);
    writeAll('users.json', users);
    res.status(201).json({ message: 'User registered successfully',
        user: {
            name, email, role
        }
    });
}

function login (req, res) {
    console.log('User Login Route');
    const { email, password } = req.body;
    
    if (!email || !password) {
        return res.status(400).json({ message: 'missing required fields' });
    }
    const users = readAll('users.json');
    const user = users.find(user => user.email === email);
    if (!user) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }
    const isPasswordValid = bcryptjs.compareSync(password, user.password);
    if (!isPasswordValid) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    res.status(200).json({ message: 'Login successful', token,
        user: {
            name: user.name,
            email: user.email,
            role: user.role
        } });
    }

    module.exports = { register, login };