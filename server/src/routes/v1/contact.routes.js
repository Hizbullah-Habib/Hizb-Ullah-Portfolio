import { Router } from "express";

import validate from "../../middleware/validate.middleware.js";
import { successResponse } from "../../utils/api-response.js";
import { contactSchema } from "../../validators/contact.validator.js";
import { sendContactEmail } from "../../services/contact.service.js";

export const createContactRouter = (
  emailService = sendContactEmail,
) => {
  const router = Router();

  router.post("/", validate(contactSchema), async (req, res, next) => {
    try {
      const emailResult = await emailService(req.validatedBody);

      return successResponse(res, {
        statusCode: 200,
        message: "Your message has been sent successfully.",
        data: {
          received: true,
          emailId: emailResult.id,
        },
      });
    } catch (error) {
      return next(error);
    }
  });

  return router;
};

export default createContactRouter();
