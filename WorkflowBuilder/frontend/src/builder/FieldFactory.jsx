import { NodeInput, NodeSelect, NodeTextarea, NodeDateTime } from '../nucleus/FormControls';
import { extractVariables } from '../utils/variableUtils';

export const FieldFactory = ({ field, value, onChange, onRemoveVariable, isLast }) => {
  const handleChange = (e) => {
    onChange(field.name, e.target.value);
  };

  const handleRemoveVariable = (varName) => {
    if (onRemoveVariable) {
      onRemoveVariable(field.name, varName);
    }
  };

  const variables = field.supportsVariables ? extractVariables(value || '') : [];

  switch (field.type) {
    case 'input':
      return (
        <NodeInput
          label={field.label}
          value={value}
          onChange={handleChange}
          placeholder={field.placeholder}
          variables={variables}
          onRemoveVariable={field.supportsVariables ? handleRemoveVariable : undefined}
          isLast={isLast}
        />
      );

    case 'select':
      return (
        <NodeSelect
          label={field.label}
          value={value}
          onChange={handleChange}
          options={field.options || []}
          isLast={isLast}
        />
      );

    case 'textarea':
      return (
        <NodeTextarea
          label={field.label}
          value={value}
          onChange={handleChange}
          placeholder={field.placeholder}
          minRows={field.minRows || 2}
          isLast={isLast}
        />
      );

    case 'datetime':
      return (
        <NodeDateTime
          label={field.label}
          value={value}
          onChange={handleChange}
          isLast={isLast}
        />
      );

    default:
      return null;
  }
};

export const FieldList = ({ fields, values, setValue, onRemoveVariable }) => {
  const totalFields = fields.length;

  return (
    <>
      {fields.map((field, index) => (
        <FieldFactory
          key={field.name}
          field={field}
          value={values[field.name]}
          onChange={setValue}
          onRemoveVariable={onRemoveVariable}
          isLast={index === totalFields - 1}
        />
      ))}
    </>
  );
};
