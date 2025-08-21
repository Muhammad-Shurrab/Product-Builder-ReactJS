import type { ReactNode } from "react";

interface IProps {
  children: ReactNode;
  className?: string;
}

// const Alert: FC<IProps> = ({ title }) => {
const Button = ({ children, className }: IProps) => {
  return (
    <button className={`${className}w-full  p-2 text-white rounded-md`}>
      {children}
    </button>
  );
};

export default Button;
