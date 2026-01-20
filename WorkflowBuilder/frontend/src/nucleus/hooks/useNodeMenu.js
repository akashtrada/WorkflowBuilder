import { useState, useCallback, useRef } from "react";
import { useStore } from "../../store";

export const useNodeMenu = (nodeId) => {
  const nodeRef = useRef(null);
  const [contextMenu, setContextMenu] = useState(null);
  const deleteNode = useStore((state) => state.deleteNode);

  const handleContextMenu = useCallback((event) => {
    event.preventDefault();
    event.stopPropagation();
    if (nodeRef.current) {
      const rect = nodeRef.current.getBoundingClientRect();
      setContextMenu({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      });
    }
  }, []);

  const handleClose = useCallback(() => {
    setContextMenu(null);
  }, []);

  const handleMenuClick = useCallback((actionName) => {
    switch (actionName) {
      case 'delete':
        deleteNode(nodeId);
        break;
      default:
        break;
    }
  }, [nodeId, deleteNode]);

  return {
    nodeRef,
    contextMenu,
    handleContextMenu,
    handleClose,
    handleMenuClick,
  };
};