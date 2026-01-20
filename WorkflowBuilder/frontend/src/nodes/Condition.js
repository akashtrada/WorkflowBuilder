import { useState } from 'react';
import { BaseNode } from '../nucleus/BaseNode';
import { NodeInput, NodeSelect } from '../nucleus/FormControls';
import { HANDLE_CONFIGS } from '../utils/NodeHelpers';

export const Condition = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '');
  const [operator, setOperator] = useState(data?.operator || 'equals');

  return (
    <BaseNode
      id={id}
      title="Condition"
      handles={HANDLE_CONFIGS.leftRight(id)}
    >
      <NodeInput
        label="Condition"
        value={condition}
        onChange={(e) => setCondition(e.target.value)}
        placeholder="e.g. status === 'success'"
      />
      <NodeSelect
        label="Operator"
        value={operator}
        onChange={(e) => setOperator(e.target.value)}
        options={[
          { value: 'equals', label: 'Equals' },
          { value: 'notEquals', label: 'Not Equals' },
          { value: 'contains', label: 'Contains' },
        ]}
      />
    </BaseNode>
  );
};
