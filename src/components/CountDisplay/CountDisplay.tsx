interface CountDisplayProps {
  count: number;
}

function CountDisplay({ count }: CountDisplayProps) {
  return <span>{count}</span>;
}

export default CountDisplay;
