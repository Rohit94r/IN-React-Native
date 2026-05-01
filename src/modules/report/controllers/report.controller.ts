import { asyncHandler } from "../../../lib/asyncHandler";
import { ReportService } from "../services/report.service";

const service = new ReportService();

export const reportController = {
  report: asyncHandler(async (req, res) =>
    res.status(201).json(await service.report(req.user!.id, req.body.reportedId, req.body.reason, req.body.details, req.body.evidenceUrl))
  ),
  block: asyncHandler(async (req, res) => res.status(201).json(await service.block(req.user!.id, req.body.blockedId))),
  appeal: asyncHandler(async (req, res) => res.status(201).json(await service.appeal(req.user!.id, req.body.message)))
};
