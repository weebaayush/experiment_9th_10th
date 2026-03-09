const express = require('express');

const cors = require('cors');

const app = express();

const port = 3000; 


app.use(cors());


app.get('/users', (req, res) => {
  
 return res.json({userid:'123456'});
}); 

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});