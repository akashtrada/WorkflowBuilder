import { useState } from 'react';
import { BaseNode } from '../nucleus/BaseNode';
import { NodeTextarea, NodeSelect } from '../nucleus/FormControls';
import { HANDLE_CONFIGS } from '../utils/NodeHelpers';

export const Transform = ({ id, data }) => {
  const [transformLogic, setTransformLogic] = useState(data?.transformLogic || '');
  const [outputFormat, setOutputFormat] = useState(data?.outputFormat || 'json');

  return (
    <BaseNode
      id={id}
      title="Transform"
      handles={HANDLE_CONFIGS.leftRight(id)}
    >
      <NodeTextarea
        label="Transform Logic"
        value={transformLogic}
        onChange={(e) => setTransformLogic(e.target.value)}
        placeholder="data => ({ id: data.userId })"
        minRows={3}
      />
      <NodeSelect
        label="Output Format"
        value={outputFormat}
        onChange={(e) => setOutputFormat(e.target.value)}
        options={[
          { value: 'json', label: 'JSON' },
          { value: 'text', label: 'Text' },
        ]}
      />
    </BaseNode>
  );
};
