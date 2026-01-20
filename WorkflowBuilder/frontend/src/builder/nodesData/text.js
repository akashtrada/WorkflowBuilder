import { HANDLE_CONFIGS } from "../../utils/NodeHelpers";
import { NODE_INFO } from "../../utils/constantsPlus";

export const text = {
  type: 'text',
  title: NODE_INFO.text.title,
  description: NODE_INFO.text.description,
  icon: 'text',
  handles: (id) => HANDLE_CONFIGS.right(id, 'output'),
  fields: [
    {
      name: 'text',
      type: 'input',
      label: 'Text',
      defaultValue: '',
      placeholder: 'Type "{{" to utilize variables',
      supportsVariables: true,
    },
  ],
};
