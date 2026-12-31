import { Router } from "express";

import validate from "../../middleware/validate.middleware.js";
import { successResponse } from "../../utils/api-response.js";
import { contactSchema } from "../../validators/contact.validator.js";

const router = Router();

router.post("/", validate(contactSchema), (req, res) => {
  return successResponse(res, {
    statusCode: 200,
    message: "Contact request validated successfully.",
    data: {
      received: true,
    },
  });
});

export default router;
