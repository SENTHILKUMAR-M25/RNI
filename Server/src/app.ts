import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";

import { errorHandler, notFoundHandler } from "./middleware/error";
import { CORS_ORIGINS, RATE_LIMIT_WINDOW_MS, RATE_LIMIT_MAX_REQUESTS } from "./config/constants";

import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";
import propertyRoutes from "./routes/property.routes";
import projectRoutes from "./routes/project.routes";
import builderRoutes from "./routes/builder.routes";
import leadRoutes from "./routes/lead.routes";
import siteVisitRoutes from "./routes/siteVisit.routes";
import paymentRoutes from "./routes/payment.routes";
import notificationRoutes from "./routes/notification.routes";
import analyticsRoutes from "./routes/analytics.routes";
import cmsRoutes from "./routes/cms.routes";
import crmRoutes from "./routes/crm.routes";
import subscriptionRoutes from "./routes/subscription.routes";
import documentRoutes from "./routes/document.routes";
import settingsRoutes from "./routes/settings.routes";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: CORS_ORIGINS,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(
  rateLimit({
    windowMs: RATE_LIMIT_WINDOW_MS,
    max: RATE_LIMIT_MAX_REQUESTS,
    message: { success: false, message: "Too many requests, please try again later" },
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/properties", propertyRoutes);
app.use("/api/v1/projects", projectRoutes);
app.use("/api/v1/builders", builderRoutes);
app.use("/api/v1/leads", leadRoutes);
app.use("/api/v1/site-visits", siteVisitRoutes);
app.use("/api/v1/payments", paymentRoutes);
app.use("/api/v1/notifications", notificationRoutes);
app.use("/api/v1/analytics", analyticsRoutes);
app.use("/api/v1/cms", cmsRoutes);
app.use("/api/v1/crm", crmRoutes);
app.use("/api/v1/subscriptions", subscriptionRoutes);
app.use("/api/v1/documents", documentRoutes);
app.use("/api/v1/settings", settingsRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
