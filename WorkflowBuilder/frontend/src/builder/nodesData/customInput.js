import { HANDLE_CONFIGS } from "../../utils/NodeHelpers";
import { NODE_INFO } from "../../utils/constantsPlus";

export const customInput = {
  type: 'customInput',
  title: NODE_INFO.customInput.title,
  description: NODE_INFO.customInput.description,
  icon: 'customInput',
  handles: (id) => HANDLE_CONFIGS.right(id, 'value'),
  fields: [
    {
      name: 'inputName',
      type: 'input',
      label: 'Name',
      defaultValue: (id) => id.replace('customInput-', 'input_'),
    },
    {
      name: 'inputType',
      type: 'select',
      label: 'Type',
      defaultValue: 'Text',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'File', label: 'File' },
      ],
    },
  ],
};
