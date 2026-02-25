interface ClickButtonProps {
  onPress: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
}

function ClickButton({ onPress, children }: ClickButtonProps) {
  return <button onClick={onPress}>{children}</button>;
}

export default ClickButton;
