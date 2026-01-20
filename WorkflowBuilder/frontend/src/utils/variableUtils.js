export const isValidJSVariableName = (name) => {
  if (!name || name.length === 0) return false;
  const regex = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/;
  return regex.test(name);
};
export const extractVariables = (text) => {
  if (!text) return [];
  const regex = /\{\{\s*([^}]+)\s*\}\}/g;
  const variables = [];
  let match;

  while ((match = regex.exec(text)) !== null) {
    const varName = match[1].trim();
    if (isValidJSVariableName(varName) && !variables.includes(varName)) {
      variables.push(varName);
    }
  }

  return variables;
};

export const createVariableHandles = (id, variables) => {
  return variables.map((varName, index) => ({
    position: 'Left',
    id: `${id}-${varName}`,
    style: { top: `${(100 / (variables.length + 1)) * (index + 1)}%` },
  }));
};

export const createVariableRegExp = (varName) => {
  return new RegExp(`\\{\\{\\s*${varName}\\s*\\}\\}`, 'g');
};

export const removeVariableFromText = (text, varName) => {
  const regex = createVariableRegExp(varName);
  return text.replace(regex, '').trim();
};
