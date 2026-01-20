import { useMemo } from "react";
import RawIcon from "./RawIcon";

const containerStyle = {
  backgroundColor: 'rgb(238, 242, 255)',
  padding: '8px',
  borderRadius: '6px',
  marginBottom: '16px',
};

const headerStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
};

const titleWrapperStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
};

const titleStyle = {
  fontSize: '24px',
  fontWeight: 'bold',
  marginLeft: '8px',
  color: '#000000',
};

const descriptionStyle = {
  fontSize: '16px',
  color: '#6b7280',
  marginTop: '8px',
};

const closeIconStyle = {
  fontSize: '24px',
  cursor: 'pointer',
  color: '#6b7280',
};

export default function NodeDetail({ title, type, description, onClose, customStyle }) {
  const mergedContainerStyle = useMemo(
    () => ({ ...containerStyle, ...customStyle }),
    [customStyle]
  );

  return (
    <div style={mergedContainerStyle}>
      <div style={headerStyle}>
        <div style={titleWrapperStyle}>
          {type &&
            <RawIcon
              type={type}
              style={{ fontSize: '24px' }}
            />}
          <span style={titleStyle}>
            {title}
          </span>
        </div>
        <RawIcon
          type="cancel"
          style={closeIconStyle}
          onClick={onClose}
        />
      </div>
      {description &&
        <div style={descriptionStyle}>
          {description}
        </div>}
    </div>
  );
}
