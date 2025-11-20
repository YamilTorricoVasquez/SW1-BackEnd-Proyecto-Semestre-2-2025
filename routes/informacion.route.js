import { Router } from "express"

import { InformacionController } from "../controllers/informacion.controller.js";
const router = Router()

router.post('/registrar', InformacionController.registrar)
router.get('/obtener/:id_bebe', InformacionController.obtenerDatobebe)
export default router;