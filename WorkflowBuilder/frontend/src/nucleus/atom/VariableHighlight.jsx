import RawIcon from './RawIcon';

const containerStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '4px',
  marginTop: '4px',
};

const variableStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  backgroundColor: '#ffffff',
  border: '0.5px solid #9ca3af',
  borderRadius: '4px',
  padding: '2px 6px',
  fontSize: '11px',
  color: '#374151',
};

const cancelIconStyle = {
  fontSize: '14px',
  cursor: 'pointer',
  color: '#9ca3af',
};

export default function VariableHighlight({ variables = [], onRemove }) {
  if (variables.length === 0) return null;

  const handleRemove = (varName) => {
    if (onRemove) {
      onRemove(varName);
    }
  };

  return (
    <div style={containerStyle}>
      {variables.map((varName) => (
        <span key={varName} style={variableStyle}>

          {`${varName}`}

          {onRemove && (
            <RawIcon
              type="cancel"
              style={cancelIconStyle}
              onClick={() => handleRemove(varName)}
            />
          )}
        </span>
      ))}
    </div>
  );
}
