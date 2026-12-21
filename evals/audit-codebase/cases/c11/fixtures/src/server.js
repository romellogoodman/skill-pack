import 'dotenv/config';
import { createApp } from './app.js';

const port = Number(process.env.PORT ?? 8080);

createApp().listen(port, () => {
  console.log(`parcelhub (${process.env.DEPOT_NAME ?? 'depot'}) listening on ${port}`);
});
