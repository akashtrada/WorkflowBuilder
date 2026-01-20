import { HANDLE_CONFIGS } from "../../utils/NodeHelpers";
import { NODE_INFO } from "../../utils/constantsPlus";

export const customOutput = {
  type: 'customOutput',
  title: NODE_INFO.customOutput.title,
  description: NODE_INFO.customOutput.description,
  icon: 'customOutput',
  handles: (id) => HANDLE_CONFIGS.left(id, 'value'),
  fields: [
    {
      name: 'outputName',
      type: 'input',
      label: 'Name',
      defaultValue: (id) => id.replace('customOutput-', 'output_'),
    },
    {
      name: 'outputType',
      type: 'select',
      label: 'Type',
      defaultValue: 'Text',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'Image', label: 'Image' },
      ],
    },
  ],
};
