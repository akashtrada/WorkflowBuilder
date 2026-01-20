import { HANDLE_CONFIGS } from "../../utils/NodeHelpers";
import { NODE_INFO } from "../../utils/constantsPlus";

export const notification = {
  type: 'notification',
  title: NODE_INFO.notification.title,
  description: NODE_INFO.notification.description,
  icon: 'notification',
  handles: (id) => HANDLE_CONFIGS.left(id),
  fields: [
    {
      name: 'channel',
      type: 'select',
      label: 'Channel',
      defaultValue: 'email',
      options: [
        { value: 'email', label: 'Email' },
        { value: 'whatsapp', label: 'WhatsApp' },
      ],
    },
    {
      name: 'message',
      type: 'textarea',
      label: 'Message',
      placeholder: 'Notification message',
      defaultValue: '',
      minRows: 2,
    },
  ],
};
