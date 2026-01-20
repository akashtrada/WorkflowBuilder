import {useMemo, useState} from "react";
import { Handle, Position } from "reactflow";

const baseStyle = {
  width:400,
  height: "auto",
  backgroundColor: '#ffffff',
  padding: '12px 18px',
  color: '#6563E4',
  borderWidth: '1px',
  borderStyle: 'solid',
  borderColor: '#6563E4',
  borderRadius: '6px',
  transition: 'box-shadow 0.2s ease, border-color 0.15s ease',
};

const hoverStyle = {
  boxShadow: '0 4px 12px #6563E4',
};

const selectedStyle = {
  borderColor: '#6563E4',
  boxShadow: '0px 0px 0px 4px #9b9ce0',
};

// Position determines handle type (input/output)
const positionToType = {
  Left: 'target',
  Top: 'target',
  Right: 'source',
  Bottom: 'source',
};

export default function NodeCell({
  children,
  customStyle,
  selected = false,
  handles = [],
  nodeId,
}) {
  const [isHovered, setIsHovered] = useState(false);

  const cellStyle = useMemo(
    () => ({
      ...baseStyle,
      ...(isHovered ? hoverStyle : {}),
      ...(selected ? selectedStyle : {}),
      ...customStyle,
    }),
    [customStyle, selected, isHovered]
  );

  return (
    <div
      style={cellStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {handles.map((handle, index) => {
        const type = positionToType[handle.position] || 'source';
        return (
          <Handle
            key={`${nodeId}-${handle.id || index}`}
            type={type}
            position={Position[handle.position]}
            id={handle.id || `${nodeId}-${type}-${index}`}
            style={handle.style}
          />
        );
      })}
      {children}
    </div>
  );
}
