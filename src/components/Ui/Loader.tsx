
interface LoaderProps {
  size?: number;
  color?: string;
  className?: string;
}

const Loader = ({
  size = 40,
  color = "#D91222",
  className = "",
}: LoaderProps) => {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={`inline-flex items-center justify-center ${className}`}
    >
      <span
        className="avend-loader"
        style={{
          width: size,
          height: size,
          borderColor: `${color}30`,
          borderTopColor: color,
        }}
      />

      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Loader;
