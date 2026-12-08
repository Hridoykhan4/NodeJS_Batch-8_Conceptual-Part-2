import app from "./app";
import config from "./config";
import { initDB, pool } from "./db";


const startServer = async() => {
    try {
        // const time = await pool.query("SELECT NOW()");
        // console.log('Database Connected Successfully on: ', time.rows[0].now);
        await initDB()
        app.listen(config.port, () => {
          console.log(`The Express server is running on port ${config.port}`);
        });
    }   
    catch(err) {
        console.error(err);
        process.exit(1)
    }
}


startServer()