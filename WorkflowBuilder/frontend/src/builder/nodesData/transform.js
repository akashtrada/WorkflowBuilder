import { HANDLE_CONFIGS } from "../../utils/NodeHelpers";
import { NODE_INFO } from "../../utils/constantsPlus";

export const transform = {
  type: 'transform',
  title: NODE_INFO.transform.title,
  description: NODE_INFO.transform.description,
  icon: 'transform',
  handles: (id) => HANDLE_CONFIGS.leftRight(id),
  fields: [
    {
      name: 'transformLogic',
      type: 'textarea',
      label: 'Transform Logic',
      placeholder: 'data => ({ id: data.userId })',
      defaultValue: '',
      minRows: 3,
    },
    {
      name: 'outputFormat',
      type: 'select',
      label: 'Output Format',
      defaultValue: 'json',
      options: [
        { value: 'json', label: 'JSON' },
        { value: 'text', label: 'Text' },
      ],
    },
  ],
};
