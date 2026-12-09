import { Router } from "express";
import { employeeController } from "../controllers/employeeController";
import { validateEmployee } from "../validations/employeeValidation";
import { requireAdmin } from "../middleware/requireAdmin";

const router = Router();

router.get("/", employeeController.getAll);
router.post("/", requireAdmin, validateEmployee, employeeController.add);   

export default router;