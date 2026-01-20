import { memo, useMemo, useCallback } from 'react';
import { BaseNode } from '../nucleus/BaseNode';
import { useNodeState } from '../utils/useNodeState';
import { FieldList } from './FieldFactory';
import { extractVariables, createVariableHandles, removeVariableFromText } from '../utils/variableUtils';

const CreateNode = ({ id, data, config }) => {
  const { values, setValue } = useNodeState(id, data, config.fields || []);

  const handles = useMemo(() => {
    const baseHandles = config.handles(id);

    const variableFields = config.fields?.filter(f => f.supportsVariables) || [];
    const allVariables = variableFields.flatMap(field =>
      extractVariables(values[field.name] || '')
    );
    const uniqueVariables = [...new Set(allVariables)];

    if (uniqueVariables.length > 0) {
      const variableHandles = createVariableHandles(id, uniqueVariables);
      return [...variableHandles, ...baseHandles];
    }

    return baseHandles;
  }, [id, config, values]);

  const handleRemoveVariable = useCallback((fieldName, varName) => {
    const currentValue = values[fieldName] || '';
    setValue(fieldName, removeVariableFromText(currentValue, varName));
  }, [values, setValue]);

  return (
    <BaseNode
      id={id}
      title={config.title}
      type={config.type}
      description={config.description}
      handles={handles}
    >
      {config.fields?.length > 0 && (
        <FieldList
          fields={config.fields}
          values={values}
          setValue={setValue}
          onRemoveVariable={handleRemoveVariable}
        />
      )}
    </BaseNode>
  );
};

const MemoizedNode = memo(CreateNode);

export const BuilderNodes = (manifest) => {
  const nodeTypes = {};
  Object.keys(manifest).forEach((key) => {
    const config = manifest[key];
    nodeTypes[config.type] = (props) => <MemoizedNode {...props} config={config} />;
  });
  return nodeTypes;
};
