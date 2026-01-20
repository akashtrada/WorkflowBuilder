import { useState } from 'react';
import { BaseNode } from '../nucleus/BaseNode';
import { NodeTextarea, NodeSelect } from '../nucleus/FormControls';
import { HANDLE_CONFIGS } from '../utils/NodeHelpers';

export const Notification = ({ id, data }) => {
  const [channel, setChannel] = useState(data?.channel || 'email');
  const [message, setMessage] = useState(data?.message || '');

  return (
    <BaseNode
      id={id}
      title="Notification"
      handles={HANDLE_CONFIGS.left(id)}
    >
      <NodeSelect
        label="Channel"
        value={channel}
        onChange={(e) => setChannel(e.target.value)}
        options={[
          { value: 'email', label: 'Email' },
          { value: 'whatsapp', label: 'WhatsApp' },
        ]}
      />
      <NodeTextarea
        label="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Notification message"
        minRows={2}
      />
    </BaseNode>
  );
};
