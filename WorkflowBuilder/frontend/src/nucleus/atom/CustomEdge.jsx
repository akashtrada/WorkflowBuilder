import { getBezierPath, EdgeLabelRenderer, BaseEdge } from 'reactflow';
import CancelIcon from '@mui/icons-material/Cancel';
import { useStore } from '../../store';

export const CustomEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
}) => {
  const onEdgesChange = useStore((state) => state.onEdgesChange);

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const handleDeleteEdge = (event) => {
    event.stopPropagation();
    onEdgesChange([{ id, type: 'remove' }]);
  };

  return (
    <>
      <BaseEdge path={edgePath} markerEnd={markerEnd} style={style} />
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            pointerEvents: 'all',
          }}
          className="nodrag nopan"
        >
          <CancelIcon
            onClick={handleDeleteEdge}
            sx={{
              fontSize: 24,
              color: '#6563E4',
              cursor: 'pointer',
              backgroundColor: '#fff',
              borderRadius: '50%',
            }}
          />
        </div>
      </EdgeLabelRenderer>
    </>
  );
};
