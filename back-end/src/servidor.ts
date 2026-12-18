import express from "express";
import cors from "cors";
import "reflect-metadata";
import { createConnection } from "typeorm";

import RotasUsuário from "./rotas/rotas-usuário";
import RotasArtista from "./rotas/rotas-artista";
import RotasPatrocinador from "./rotas/rotas-patrocinador";

const app = express();
const PORT = process.env.PORT
const CORS_ORIGIN = process.env.CORS_ORIGIN;

app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());
app.use("/usuarios", RotasUsuário);
app.use("/artistas", RotasArtista);
app.use("/patrocinadores", RotasPatrocinador);

app.listen(PORT || 3333);
const conexão = createConnection();
export default conexão;