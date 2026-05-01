import { asyncHandler } from "../../../lib/asyncHandler";
import { DiscoveryService } from "../services/discovery.service";

const service = new DiscoveryService();

export const discoveryController = {
  list: asyncHandler(async (req, res) => res.json(await service.discover(req.user!.id, req.query)))
};
