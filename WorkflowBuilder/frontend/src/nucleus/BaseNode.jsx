import NodeCell from "./atom/NodeCell";
import NodeDetail from "./atom/NodeDetail";
import NodeMenu from "./atom/NodeMenu";
import { useNodeMenu } from "./hooks/useNodeMenu";
import { useStore } from "../store";

export const BaseNode = ({
  id,
  title,
  type,
  description,
  children,
  handles = [],
}) => {
  const {
    nodeRef,
    contextMenu,
    handleContextMenu,
    handleClose,
    handleMenuClick,
  } = useNodeMenu(id);

  const deleteNode = useStore((state) => state.deleteNode);

  const handleNodeClose = () => {
    deleteNode(id);
  };

  return (
    <div
      ref={nodeRef}
      onContextMenu={handleContextMenu}
      style={{ position: 'relative' }}
    >
      <NodeCell handles={handles} nodeId={id}>
        {title && (
          <NodeDetail
            title={title}
            type={type}
            description={description}
            onClose={handleNodeClose}
          />
        )}
        <div>{children}</div>
      </NodeCell>
      {contextMenu && (
        <NodeMenu
          position={contextMenu}
          onClose={handleClose}
          onClick={handleMenuClick}
        />
      )}
    </div>
  );
};
