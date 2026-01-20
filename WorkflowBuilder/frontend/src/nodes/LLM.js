// llmNode.js

import { BaseNode } from '../nucleus/BaseNode';
import { HANDLE_CONFIGS } from '../utils/NodeHelpers';

export const LLM = ({ id, data }) => {

  return (
    <BaseNode
      id={id}
      title="LLM"
      handles={HANDLE_CONFIGS.llm(id)}
    >
      <span>This is a LLM.</span>
    </BaseNode>
  );
}
