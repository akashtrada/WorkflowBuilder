import { useEffect } from "react";
import NodeMenuItems from "./NodeMenuItems";

const contextMenuStyle = {
  position: 'absolute',
  zIndex: 1000,
  backgroundColor: '#fff',
  borderRadius: '8px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
  padding: '12px 16px',
  minWidth: '120px',
};

const defaultMenuItems = [
  { name: 'delete', label: 'Delete', color: '#dc3545' },
];

export default function NodeMenu({ position, onClose, onClick, items = defaultMenuItems }) {
  useEffect(() => {
    const handleClickOutside = () => onClose();
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [onClose]);

  const handleItemClick = (name) => {
    onClick(name);
    onClose();
  };

  return (
    <div
      style={{ ...contextMenuStyle, left: position.x, top: position.y }}
      className="react-flow__context-menu"
    >
      <NodeMenuItems items={items} onClick={handleItemClick} />
    </div>
  );
}
