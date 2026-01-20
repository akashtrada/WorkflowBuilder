import { useState, useEffect } from 'react';
import { useStore } from '../store';

export const useNodeState = (id, data, fields) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const getInitialValues = () => {
    const initial = {};
    fields.forEach((field) => {
      if (data?.[field.name] !== undefined) {
        initial[field.name] = data[field.name];
      } else if (typeof field.defaultValue === 'function') {
        initial[field.name] = field.defaultValue(id);
      } else {
        initial[field.name] = field.defaultValue ?? '';
      }
    });
    return initial;
  };

  const [values, setValues] = useState(getInitialValues);

  useEffect(() => {
    fields.forEach((field) => {
      if (data?.[field.name] === undefined) {
        updateNodeField(id, field.name, values[field.name]);
      }
    });
  }, []);

  const setValue = (fieldName, fieldValue) => {
    setValues((prev) => ({ ...prev, [fieldName]: fieldValue }));
    updateNodeField(id, fieldName, fieldValue);
  };

  return { values, setValue };
};