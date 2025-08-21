const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth', userRoutes);

// Conexión a la base de datos
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB conectada - auth-service'))
  .catch(err => console.log('Error de conexión', err));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log("auth-service escuchando en el puerto", PORT));
