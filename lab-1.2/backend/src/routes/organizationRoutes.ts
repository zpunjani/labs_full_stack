import { Router } from "express";
import { organizationController } from "../controllers/organizationController";
import { validateOrganizationBody } from "../validations/organizationValidation";
import { requireUser } from "../middleware/requireUser";

const router = Router();

router.get("/", organizationController.getAll);
router.post("/", requireUser, validateOrganizationBody, organizationController.add);
router.delete("/", requireUser, validateOrganizationBody, organizationController.remove);

export default router;

