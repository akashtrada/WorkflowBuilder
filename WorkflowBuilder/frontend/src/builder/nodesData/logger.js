import { HANDLE_CONFIGS } from "../../utils/NodeHelpers";
import { NODE_INFO } from "../../utils/constantsPlus";

export const logger = {
  type: 'logger',
  title: NODE_INFO.logger.title,
  description: NODE_INFO.logger.description,
  icon: 'logger',
  handles: (id) => HANDLE_CONFIGS.left(id),
  fields: [
    {
      name: 'logLevel',
      type: 'select',
      label: 'Log Level',
      defaultValue: 'info',
      options: [
        { value: 'info', label: 'Info' },
        { value: 'warn', label: 'Warning' },
        { value: 'error', label: 'Error' },
      ],
    },
    {
      name: 'messagePrefix',
      type: 'input',
      label: 'Message Prefix',
      placeholder: 'Workflow Log',
      defaultValue: '',
    },
  ],
};
