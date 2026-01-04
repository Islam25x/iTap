import { Link } from "react-router-dom";

type TextLinkProps = {
  to: string;
  children: React.ReactNode;
  className?: string;
};

const TextLink = ({ to, children, className }: TextLinkProps) => {
  return (
    <Link
      to={to}
      className={`text-sm text-blue-600 hover:underline ${className ?? ""}`}
    >
      {children}
    </Link>
  );
};

export default TextLink;
