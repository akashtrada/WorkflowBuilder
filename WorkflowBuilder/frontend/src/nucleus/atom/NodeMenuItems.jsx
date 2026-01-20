
const menuItemStyle = {
  height:40,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: 'pointer',
  fontSize: '24px',
  transition: 'background-color 0.15s ease',
  borderRadius: '4px',
};

export default function NodeMenuItems({ items, onClick }) {

  return (
    <>
      {items.map((item) => (
        <div
          key={item.name}
          style={{
            ...menuItemStyle,
            color: item.color,
          }}
          onClick={(e) => {
            e.stopPropagation();
            onClick(item.name);
          }}
        >
          {item.label}
        </div>
      ))}
    </>
  );
}
