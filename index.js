import express from 'express';
import bootstrap from './src/modules/app.controller.js';
const app = express();
const port = 3000;

await bootstrap(app,express);

app.listen(port, () => {
    console.log(`Done connection server in port ${port}`);
})