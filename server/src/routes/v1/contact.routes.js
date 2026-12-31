import { Router } from "express";
import { rateLimit } from "express-rate-limit";

import validate from "../../middleware/validate.middleware.js";
import { successResponse } from "../../utils/api-response.js";
import { contactSchema } from "../../validators/contact.validator.js";
import { sendContactEmail } from "../../services/contact.service.js";

export const createContactRouter = (
  emailService = sendContactEmail,
) => {
  const router = Router();

  const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
      success: false,
      message: "Too many contact requests. Please try again later.",
    },
  });

  router.post(
    "/",
    contactLimiter,
    validate(contactSchema),
    async (req, res, next) => {
      try {
        const { website, ...contactData } = req.validatedBody;

        if (website) {
          return successResponse(res, {
            statusCode: 200,
            message: "Your message has been sent successfully. Thank you for reaching out!",
            data: {
              received: true,
            },
          });
        }

        const emailResult = await emailService(contactData);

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
    },
  );

  return router;
};

export default createContactRouter();
