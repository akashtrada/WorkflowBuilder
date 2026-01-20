import InputIcon from '@mui/icons-material/Input';
import OutputRoundedIcon from '@mui/icons-material/OutputRounded';
import SmartToyRoundedIcon from '@mui/icons-material/SmartToyRounded';
import TextFieldsRoundedIcon from '@mui/icons-material/TextFieldsRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';
import RuleRoundedIcon from '@mui/icons-material/RuleRounded';
import ApiRoundedIcon from '@mui/icons-material/ApiRounded';
import TransformRoundedIcon from '@mui/icons-material/TransformRounded';
import BugReportRoundedIcon from '@mui/icons-material/BugReportRounded';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import CancelRoundedIcon from '@mui/icons-material/CancelRounded';

const iconStyle = {
  fontSize: '24px',
};

export default function RawIcon({ type, style = iconStyle, onClick }) {
  const iconProps = { style, onClick };

  switch (type) {
    case 'customInput':
      return <InputIcon {...iconProps} />;
    case 'customOutput':
      return <OutputRoundedIcon {...iconProps} />;
    case 'llm':
      return <SmartToyRoundedIcon {...iconProps} />;
    case 'text':
      return <TextFieldsRoundedIcon {...iconProps} />;
    case 'schedule':
      return <ScheduleRoundedIcon {...iconProps} />;
    case 'condition':
      return <RuleRoundedIcon {...iconProps} />;
    case 'apiRequest':
      return <ApiRoundedIcon {...iconProps} />;
    case 'transform':
      return <TransformRoundedIcon {...iconProps} />;
    case 'logger':
      return <BugReportRoundedIcon {...iconProps} />;
    case 'notification':
      return <NotificationsRoundedIcon {...iconProps} />;
    case 'cancel':
      return <CancelRoundedIcon {...iconProps} />;
    default:
      return null;
  }
}