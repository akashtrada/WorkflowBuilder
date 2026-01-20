// inputNode.js

import { useState } from 'react';
import { BaseNode } from '../nucleus/BaseNode';
import { NodeInput, NodeSelect } from '../nucleus/FormControls';
import { HANDLE_CONFIGS } from '../utils/NodeHelpers';

export const Input = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Input"
      handles={HANDLE_CONFIGS.right(id)}
    >
      <NodeInput
        label="Name"
        value={currName}
        onChange={(e) => setCurrName(e.target.value)}
      />
      <NodeSelect
        label="Type"
        value={inputType}
        onChange={(e) => setInputType(e.target.value)}
        options={[
          { value: 'Text', label: 'Text' },
          { value: 'File', label: 'File' },
        ]}
      />
    </BaseNode>
  );
}
