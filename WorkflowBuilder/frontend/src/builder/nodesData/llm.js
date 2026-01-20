import { HANDLE_CONFIGS } from "../../utils/NodeHelpers";
import { NODE_INFO } from "../../utils/constantsPlus";

export const llm = {
  type: 'llm',
  title: NODE_INFO.llm.title,
  description: NODE_INFO.llm.description,
  icon: 'llm',
  handles: (id) => HANDLE_CONFIGS.llm(id),
  fields: [],
  customContent: () => <span>This is a LLM.</span>,
};
