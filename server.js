const express = require ('express');
const fs = require('fs');
const path = require('path')

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.use(express.static(path.join (__dirname, 'public')));

app.get('/', (request, response) => {

    const jsonFilePath = path.join(__dirname, 'data', 'applePieData.json');

    fs.readFile(jsonFilePath,(error, datafromFile) => {
        if(error){
            console.error('Failed to read from file', error);
            return response.status(500).send('Failed to read from File.');
        }

        const jsonData = JSON.parse(datafromFile);
        response.render('index', {recipe: jsonData});

    })

});



app.listen(PORT, () => {
    console.log('Server is running on port: ' + PORT);
})