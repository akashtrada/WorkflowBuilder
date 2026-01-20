import { HANDLE_CONFIGS } from "../../utils/NodeHelpers";
import { NODE_INFO } from "../../utils/constantsPlus";

export const condition = {
  type: 'condition',
  title: NODE_INFO.condition.title,
  description: NODE_INFO.condition.description,
  icon: 'condition',
  handles: (id) => HANDLE_CONFIGS.leftRight(id),
  fields: [
    {
      name: 'condition',
      type: 'input',
      label: 'Condition',
      placeholder: "e.g. status === 'success'",
      defaultValue: '',
    },
    {
      name: 'operator',
      type: 'select',
      label: 'Operator',
      defaultValue: 'equals',
      options: [
        { value: 'equals', label: 'Equals' },
        { value: 'notEquals', label: 'Not Equals' },
        { value: 'contains', label: 'Contains' },
      ],
    },
  ],
};
