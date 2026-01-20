import { useState } from 'react';
import { BaseNode } from '../nucleus/BaseNode';
import { NodeInput, NodeSelect } from '../nucleus/FormControls';
import { HANDLE_CONFIGS } from '../utils/NodeHelpers';

export const Logger = ({ id, data }) => {
  const [logLevel, setLogLevel] = useState(data?.logLevel || 'info');
  const [messagePrefix, setMessagePrefix] = useState(data?.messagePrefix || '');

  return (
    <BaseNode
      id={id}
      title="Logger"
      handles={HANDLE_CONFIGS.left(id)}
    >
      <NodeSelect
        label="Log Level"
        value={logLevel}
        onChange={(e) => setLogLevel(e.target.value)}
        options={[
          { value: 'info', label: 'Info' },
          { value: 'warn', label: 'Warning' },
          { value: 'error', label: 'Error' },
        ]}
      />
      <NodeInput
        label="Message Prefix"
        value={messagePrefix}
        onChange={(e) => setMessagePrefix(e.target.value)}
        placeholder="Workflow Log"
      />
    </BaseNode>
  );
};
