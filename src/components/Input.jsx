function Input({
  type = "text",
  placeholder,
  value,
  onChange,
  inputRef,
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      ref={inputRef}
    />
  );
}

export default Input;