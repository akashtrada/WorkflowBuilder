import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import VariableHighlight from "./atom/VariableHighlight";

const getFieldWrapperStyle = (isLast) => ({
  marginBottom: isLast ? 0 : '16px',
  width: '100%',
});

export const NodeInput = ({
  label,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  maxRows = 6,
  variables = [],
  onRemoveVariable,
  isLast = false
}) => {
  const hasVariables = variables.length > 0;

  return (
    <div style={getFieldWrapperStyle(isLast)}>
      <TextField
        label={label}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        size="small"
        fullWidth
        multiline
        minRows={1}
        maxRows={maxRows}
        slotProps={{
          input: { style: { fontSize: '12px'} },
          inputLabel: { style: { fontSize: '12px' } }
        }}
      />
      {hasVariables && (
        <VariableHighlight
          variables={variables}
          onRemove={onRemoveVariable}
        />
      )}
    </div>
  );
};

export const NodeTextarea = ({
  label,
  value,
  onChange,
  placeholder = '',
  minRows = 2,
  isLast = false
}) => {
  return (
    <div style={getFieldWrapperStyle(isLast)}>
      <TextField
        label={label}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        size="small"
        fullWidth
        multiline
        minRows={minRows}
        slotProps={{
          input: { style: { fontSize: '12px' } },
          inputLabel: { style: { fontSize: '12px' } }
        }}
      />
    </div>
  );
};

export const NodeDateTime = ({
  label,
  value,
  onChange,
  isLast = false
}) => {
  const stopPropagation = (e) => {
    e.stopPropagation();
  };

  return (
    <div
      style={getFieldWrapperStyle(isLast)}
      className="nodrag nopan"
      onClick={stopPropagation}
      onMouseDown={stopPropagation}
      onPointerDown={stopPropagation}
    >
      <TextField
        label={label}
        type="datetime-local"
        value={value}
        onChange={onChange}
        size="small"
        fullWidth
        slotProps={{
          input: { style: { fontSize: '12px' } },
          inputLabel: { shrink: true, style: { fontSize: '12px' } }
        }}
      />
    </div>
  );
};

export const NodeSelect = ({
  label,
  value,
  onChange,
  options = [],
  isLast = false
}) => {
  const stopPropagation = (e) => {
    e.stopPropagation();
  };

  return (
    <div
      style={getFieldWrapperStyle(isLast)}
      className="nodrag nopan"
      onClick={stopPropagation}
      onMouseDown={stopPropagation}
      onPointerDown={stopPropagation}
    >
      <TextField
        select
        label={label}
        value={value}
        onChange={onChange}
        size="small"
        fullWidth
        slotProps={{
          input: { style: { fontSize: '12px' } },
          inputLabel: { style: { fontSize: '12px' } }
        }}
      >
        {options.map(opt => (
          <MenuItem key={opt.value} value={opt.value} sx={{ fontSize: '12px' }}>
            {opt.label}
          </MenuItem>
        ))}
      </TextField>
    </div>
  );
};
