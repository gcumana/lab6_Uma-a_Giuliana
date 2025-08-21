const express = require('express');
const dotenv = require('dotenv');
const notificationRoutes = require('./routes/notificationRoutes');

dotenv.config();

const app = express();
app.use(express.json());
app.use('/notifications', notificationRoutes);

const PORT = process.env.PORT || 4003;
app.listen(PORT, () => console.log("notification-service escuchando en el puerto", PORT));