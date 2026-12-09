import { Router } from "express";
import { employeeController } from "../controllers/employeeController";
import { validateEmployee } from "../validations/employeeValidation";
import { requireUser } from "../middleware/requireUser";

const router = Router();

router.get("/", employeeController.getAll);
router.post("/", requireUser, validateEmployee, employeeController.add);   

export default router;