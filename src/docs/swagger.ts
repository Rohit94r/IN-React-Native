import swaggerJSDoc from "swagger-jsdoc";

export const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Social Dating Backend API",
      version: "1.0.0",
      description: "Authentication, onboarding, discovery, swipe, match, chat, moderation, safety, media, notifications, subscriptions, and analytics APIs."
    },
    servers: [{ url: "http://localhost:4000" }],
    components: {
      securitySchemes: {
        bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" }
      }
    },
    security: [{ bearerAuth: [] }],
    paths: {
      "/auth/google": { post: { tags: ["Auth"], summary: "Login with Firebase Google ID token", responses: { "200": { description: "Tokens issued" } } } },
      "/auth/phone": { post: { tags: ["Auth"], summary: "Login with Firebase phone OTP ID token", responses: { "200": { description: "Tokens issued" } } } },
      "/auth/refresh": { post: { tags: ["Auth"], summary: "Refresh JWT tokens", responses: { "200": { description: "Tokens issued" } } } },
      "/users/me": { get: { tags: ["Users"], summary: "Get current user" }, put: { tags: ["Users"], summary: "Update profile" } },
      "/users/location": { post: { tags: ["Users"], summary: "Update location" } },
      "/users/interests": { post: { tags: ["Users"], summary: "Update interests" } },
      "/media/upload-photo": { post: { tags: ["Media"], summary: "Upload profile photo" } },
      "/media/upload-kyc": { post: { tags: ["Media"], summary: "Upload KYC video" } },
      "/discovery": { get: { tags: ["Discovery"], summary: "Discover ranked profiles" } },
      "/swipe": { post: { tags: ["Swipe"], summary: "Like or pass a profile" } },
      "/chat/send": { post: { tags: ["Chat"], summary: "Send a message" } },
      "/chat/messages/{userId}": { get: { tags: ["Chat"], summary: "List messages with a matched user" } },
      "/chat/conversations": { get: { tags: ["Chat"], summary: "List conversations" } },
      "/admin/users": { get: { tags: ["Admin"], summary: "Moderation user queue" } },
      "/report": { post: { tags: ["Safety"], summary: "Report a user" } },
      "/block": { post: { tags: ["Safety"], summary: "Block a user" } },
      "/subscriptions/plans": { get: { tags: ["Subscriptions"], summary: "List subscription plans" } }
    }
  },
  apis: []
});
