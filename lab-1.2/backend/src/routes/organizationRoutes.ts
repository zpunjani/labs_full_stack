import { Router } from "express";
import { organizationController } from "../controllers/organizationController";
import { validateOrganizationBody } from "../validations/organizationValidation";
import { requireAdmin } from "../middleware/requireAdmin";

const router = Router();

router.get("/", organizationController.getAll);
router.post("/", requireAdmin, validateOrganizationBody, organizationController.add);
router.delete("/", requireAdmin, validateOrganizationBody, organizationController.remove);

export default router;

