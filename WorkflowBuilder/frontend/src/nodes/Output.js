// outputNode.js

import { useState } from 'react';
import { BaseNode } from '../nucleus/BaseNode';
import { NodeInput, NodeSelect } from '../nucleus/FormControls';
import { HANDLE_CONFIGS } from '../utils/NodeHelpers';

export const Output = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Output"
      handles={HANDLE_CONFIGS.left(id)}
    >
      <NodeInput
        label="Name"
        value={currName}
        onChange={(e) => setCurrName(e.target.value)}
      />
      <NodeSelect
        label="Type"
        value={outputType}
        onChange={(e) => setOutputType(e.target.value)}
        options={[
          { value: 'Text', label: 'Text' },
          { value: 'File', label: 'Image' },
        ]}
      />
    </BaseNode>
  );
}
