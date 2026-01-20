import { HANDLE_CONFIGS } from "../../utils/NodeHelpers";
import { NODE_INFO } from "../../utils/constantsPlus";

export const apiRequest = {
  type: 'apiRequest',
  title: NODE_INFO.apiRequest.title,
  description: NODE_INFO.apiRequest.description,
  icon: 'apiRequest',
  handles: (id) => HANDLE_CONFIGS.leftRight(id),
  fields: [
    {
      name: 'method',
      type: 'select',
      label: 'Method',
      defaultValue: 'GET',
      options: [
        { value: 'GET', label: 'GET' },
        { value: 'POST', label: 'POST' },
        { value: 'PUT', label: 'PUT' },
        { value: 'DELETE', label: 'DELETE' },
      ],
    },
    {
      name: 'apiUrl',
      type: 'input',
      label: 'API URL',
      placeholder: 'https://api.example.com/data',
      defaultValue: '',
    },
  ],
};
