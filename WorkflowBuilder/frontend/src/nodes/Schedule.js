import { useState } from 'react';
import { BaseNode } from '../nucleus/BaseNode';
import { NodeDateTime } from '../nucleus/FormControls';
import { HANDLE_CONFIGS } from '../utils/NodeHelpers';

export const Schedule = ({ id, data }) => {
  const [scheduleTime, setScheduleTime] = useState(data?.scheduleTime || '');

  return (
    <BaseNode
      id={id}
      title="Schedule"
      handles={HANDLE_CONFIGS.right(id)}
    >
      <NodeDateTime
        label="Schedule Time"
        value={scheduleTime}
        onChange={(e) => setScheduleTime(e.target.value)}
      />
    </BaseNode>
  );
};
