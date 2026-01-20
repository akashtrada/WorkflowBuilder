export const HANDLE_CONFIGS = {
  right: (id, handleId = 'value') => [{
    position: 'Right',
    id: `${id}-${handleId}`,
  }],

  left: (id, handleId = 'value') => [{
    position: 'Left',
    id: `${id}-${handleId}`,
  }],

  leftRight: (id, leftId = 'input', rightId = 'output') => [
    { position: 'Left', id: `${id}-${leftId}` },
    { position: 'Right', id: `${id}-${rightId}` },
  ],

  llm: (id) => [
    { position: 'Left', id: `${id}-system`, style: { top: `${100/3}%` } },
    { position: 'Left', id: `${id}-prompt`, style: { top: `${200/3}%` } },
    { position: 'Right', id: `${id}-response` },
  ],

  custom: (handles) => handles,
};
