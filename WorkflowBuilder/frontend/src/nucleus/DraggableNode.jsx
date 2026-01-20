import {useMemo} from "react";
import RawIcon from "./atom/RawIcon";

const baseStyle = {
  cursor: 'grab',
  minWidth: '80px',
  minHeight: '80px',
  display: 'flex',
  alignItems: 'center',
  borderRadius: '8px',
  backgroundColor: '#ffffff',
  justifyContent: 'center',
  flexDirection: 'column',
  textAlign: 'center',
  gap: '8px',
  paddingRight: '2px',
  paddingLeft: '2px',
  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
  border: '1px solid #e5e7eb',
};

const labelStyle = {
  color: 'black',
  fontSize: '12px',
};

export default function DraggableNode({ type, label, customStyle }){
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };

    const containerStyle = useMemo(
      () => ({ ...baseStyle, ...customStyle }),
      [customStyle]
    );

    return (
      <div
        className={type}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        style={containerStyle}
        draggable
      >
          <RawIcon type={type} />
          <span style={labelStyle}>{label}</span>
      </div>
    );
  };
