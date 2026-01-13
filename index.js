const express = require('express');
const app = express();
app.use(express.json());

app.post('/webhook', async (req, res) => {
  const { data } = req.body;
  
  if (data.status === 'document.completed') {
    // Your tagging logic will go here
  }
  
  res.status(200).json({ success: true });
});

app.listen(process.env.PORT || 3000);