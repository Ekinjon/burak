import express from "express";
import path from "path"

/** 1-entrance */
const app = express();
app.use(express.static(path.join(__dirname)));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/** 2SESSIONS */

/** 3- VIEWS */
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");




/** 4-ROUTERS */

export default app;