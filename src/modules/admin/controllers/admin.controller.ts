import { asyncHandler } from "../../../lib/asyncHandler";
import { AdminService } from "../services/admin.service";

const service = new AdminService();

export const adminController = {
  listUsers: asyncHandler(async (req, res) => res.json(await service.listUsers(req.query))),
  getUser: asyncHandler(async (req, res) => res.json(await service.getUser(req.params.id))),
  approve: asyncHandler(async (req, res) => res.json(await service.approve(req.user!.id, req.params.id, req.body?.remarks))),
  reject: asyncHandler(async (req, res) => res.json(await service.reject(req.user!.id, req.params.id, req.body.reason, req.body.remarks)))
};
