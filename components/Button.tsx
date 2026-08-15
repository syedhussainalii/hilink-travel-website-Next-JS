import Image from 'next/image';

type ButtonProps = {
  type: "button" | "submit";
  title: string;
  icon?: string;
  variant:
    | "btn_green"
    | "btn_white_text"
    | "btn_dark_green"
    | "btn_light_green"
    | "btn_white"
    | "btn_dark_green_outline";
  fullWidthOnMobile?: boolean;
  className?: string;
};

const Button = ({ type, title, icon, variant, fullWidthOnMobile, className }: ButtonProps) => {
  // Variants mapping for Tailwind styles
  const variantClasses: Record<string, string> = {
    btn_green: "bg-green-600 text-white hover:bg-green-700",
    btn_white_text: "bg-white text-black border border-gray-300 hover:bg-gray-100",
    btn_dark_green: "bg-green-700 text-white hover:bg-green-800",
    btn_light_green: "bg-green-200 text-green-800 hover:bg-green-300",
    btn_white: "bg-white text-black border border-gray-300 hover:bg-gray-100",
    btn_dark_green_outline: "border border-green-700 text-green-700 hover:bg-green-100"
  };

  return (
    <button
      type={type}
      className={`flex items-center justify-center gap-2 px-6 py-3 rounded-full transition-all
        ${fullWidthOnMobile ? "w-full sm:w-auto" : ""} 
        ${variantClasses[variant] || ""} ${className ? className : ""}
      `}
    >
      {icon && <Image src={icon} alt={title} width={20} height={20} />}
      <span className="bold-16 whitespace-nowrap">{title}</span>
    </button>
  );
};

export default Button;
