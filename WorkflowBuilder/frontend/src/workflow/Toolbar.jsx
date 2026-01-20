import DraggableNode from "../nucleus/DraggableNode";
import { getToolbarItems } from "../utils/NodeManifest";

const toolbarStyle = {
  margin:"10px",
  padding: '32px',
  backgroundColor: '#F9FAFB',
  borderRadius: '8px',
  display: 'flex',
  flexWrap: 'nowrap',
  gap: '10px',
  boxShadow: '1px 1px 3px 0px #6c737f50',
  border: '1px solid #e5e7eb',
  overflowX: 'auto',
}

export const Toolbar = () => {
    // Way 1: Simple Direct Render
    // return (
    //     <div style={toolbarStyle}>
    //       <DraggableNode type='customInput' label='Input' />
    //       <DraggableNode type='llm' label='LLM' />
    //       <DraggableNode type='customOutput' label='Output' />
    //       <DraggableNode type='text' label='Text' />
    //       <DraggableNode type='schedule' label='Schedule' />
    //       <DraggableNode type='condition' label='Condition' />
    //       <DraggableNode type='apiRequest' label='API Request' />
    //       <DraggableNode type='transform' label='Transform' />
    //       <DraggableNode type='logger' label='Logger' />
    //       <DraggableNode type='notification' label='Notification' />
    //     </div>
    // );

    // Way 2: Builder Pattern (Config-Driven)
    const items = getToolbarItems();
    return (
        <div style={toolbarStyle}>
          {items.map((item) => (
            <DraggableNode
              key={item.type}
              type={item.type}
              label={item.label}
            />
          ))}
        </div>
    );
};

