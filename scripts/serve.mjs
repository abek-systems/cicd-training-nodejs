import {createApp} from './server.mjs';
const port=Number(process.env.PORT||3000);
createApp().listen(port,'127.0.0.1',()=>console.log(`ABEK lab: http://127.0.0.1:${port}`));
