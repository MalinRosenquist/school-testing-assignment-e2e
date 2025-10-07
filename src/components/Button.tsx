type ButtonProps = {
  children: React.ReactNode;
  className: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  dataTestId?: string;
};

export const Button = ({ children, className, onClick, disabled, dataTestId }: ButtonProps) => {
  return (
    <>
      <button
        onClick={onClick}
        disabled={disabled}
        className={`px-5 py-2.5 border border-transparent rounded-lg text-white uppercase cursor-pointer font-semibold focus:outline-none transition-colors duration-250 focus:ring-3 focus:ring-blue-500 ${className}`}
        data-testid={dataTestId}
      >
        {children}
      </button>
    </>
  );
};
