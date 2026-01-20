import { HANDLE_CONFIGS } from "../../utils/NodeHelpers";
import { NODE_INFO } from "../../utils/constantsPlus";

export const schedule = {
  type: 'schedule',
  title: NODE_INFO.schedule.title,
  description: NODE_INFO.schedule.description,
  icon: 'schedule',
  handles: (id) => HANDLE_CONFIGS.right(id),
  fields: [
    {
      name: 'scheduleTime',
      type: 'datetime',
      label: 'Schedule Time',
      defaultValue: '',
    },
  ],
};
