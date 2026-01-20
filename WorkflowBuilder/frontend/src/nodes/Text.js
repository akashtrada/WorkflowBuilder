import { useState, useMemo, useCallback } from 'react';
import { BaseNode } from '../nucleus/BaseNode';
import { NodeInput } from '../nucleus/FormControls';
import { extractVariables, createVariableHandles, removeVariableFromText } from '../utils/variableUtils';

export const Text = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '');

  const variables = useMemo(() => extractVariables(currText), [currText]);

  const handles = useMemo(() => {
    const leftHandles = createVariableHandles(id, variables);
    const rightHandle = { position: 'Right', id: `${id}-output` };
    return [...leftHandles, rightHandle];
  }, [variables, id]);

  const handleRemoveVariable = useCallback((varName) => {
    setCurrText((prev) => removeVariableFromText(prev, varName));
  }, []);

  return (
    <BaseNode
      id={id}
      title="Text123"
      description={"Accepts Text from upstream nodes and allows"
        + " you to write additional text / concatenate different"
        + " texts to pass to downstream nodes."}
      handles={handles}
    >
      <NodeInput
        label="Text"
        value={currText}
        onChange={(e) => setCurrText(e.target.value)}
        placeholder='Type "{{" to utilize variables'
        variables={variables}
        onRemoveVariable={handleRemoveVariable}
      />
    </BaseNode>
  );
}
