import { useState } from 'react';
import { BaseNode } from '../nucleus/BaseNode';
import { NodeInput, NodeSelect } from '../nucleus/FormControls';
import { HANDLE_CONFIGS } from '../utils/NodeHelpers';

export const ApiRequest = ({ id, data }) => {
  const [method, setMethod] = useState(data?.method || 'GET');
  const [apiUrl, setApiUrl] = useState(data?.apiUrl || '');

  return (
    <BaseNode
      id={id}
      title="API Request"
      handles={HANDLE_CONFIGS.leftRight(id)}
    >
      <NodeSelect
        label="Method"
        value={method}
        onChange={(e) => setMethod(e.target.value)}
        options={[
          { value: 'GET', label: 'GET' },
          { value: 'POST', label: 'POST' },
          { value: 'PUT', label: 'PUT' },
          { value: 'DELETE', label: 'DELETE' },
        ]}
      />
      <NodeInput
        label="API URL"
        value={apiUrl}
        onChange={(e) => setApiUrl(e.target.value)}
        placeholder="https://api.example.com/data"
      />
    </BaseNode>
  );
};
