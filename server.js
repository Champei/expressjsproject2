const express=require('express');
const cors=require('cors');
const app=express();
const port=3001;

app.use(cors({
    origin:'https://hoppscotch.io'
}));

app.use(express.json());

const notesRoutes=require('./routes/notesRoutes');
const authRoutes=require('./routes/authRoutes');
app.use('/api/notes',notesRoutes);
app.use('/api/auth',authRoutes);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

