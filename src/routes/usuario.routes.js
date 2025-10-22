import express from "express"
import { AtualizarUsuario, criarUsuario, deletarUsuario, listarUsuarios, obterUsuario } from "../controllers/usuario.controllers.js";

const router =express.Router();

router.get("/", listarUsuarios);
router.post("/",criarUsuario);
router.get("/:id",obterUsuario)
router.put("/:id",AtualizarUsuario);
router.delete("/:id",deletarUsuario);


export default router