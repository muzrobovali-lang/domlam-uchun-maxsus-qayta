const Input = ({ placeholder, type, className }) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={`p-[16px_0px_9px_29px] rounded-[10px] border border-[#B4B4BB]${className}`}
    />
  );
};

export default Input;
