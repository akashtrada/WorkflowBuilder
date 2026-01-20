import { customInput } from "../builder/nodesData/customInput";
import { customOutput } from "../builder/nodesData/customOutput";
import { llm } from "../builder/nodesData/llm";
import { text } from "../builder/nodesData/text";
import { schedule } from "../builder/nodesData/schedule";
import { condition } from "../builder/nodesData/condition";
import { apiRequest } from "../builder/nodesData/apiRequest";
import { transform } from "../builder/nodesData/transform";
import { logger } from "../builder/nodesData/logger";
import { notification } from "../builder/nodesData/notification";

export const NodeManifest = {
  customInput,
  customOutput,
  llm,
  text,
  schedule,
  condition,
  apiRequest,
  transform,
  logger,
  notification,
};

export const getToolbarItems = () => {
  return Object.values(NodeManifest).map((config) => ({
    type: config.type,
    label: config.title,
  }));
};
