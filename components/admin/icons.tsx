import type { ReactElement } from "react";

export type IconProps = {
  size?: number;
  className?: string;
};

function createIcon(path: string): (props: IconProps) => ReactElement {
  return function Icon({ size = 18, className }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
        <path d={path} />
      </svg>
    );
  };
}

export const DashboardIcon = createIcon("M4 5h16M4 12h16M4 19h16");
export const ProductsIcon = createIcon("M21 8l-9-5-9 5v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8");
export const CategoriesIcon = createIcon("M3 5h18M3 12h18M3 19h18M9 5v14M15 5v14");
export const BlogsIcon = createIcon("M4 5h16v14H4zM10 9h4M10 13h4M10 17h2");
export const EnquiriesIcon = createIcon("M4 4h16v13H4zM4 17h10M14 17h6");
export const OrdersIcon = createIcon("M6 2l1.5 4h9L18 2M4 6h16l-1.5 14h-13L4 6zM9 11h6");
export const TestimonialsIcon = createIcon("M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z");
export const SettingsIcon = createIcon("M12 15a3 3 0 100-6 3 3 0 000 6zM12 3a9 9 0 0018 9M5 14h14");
export const LogoutIcon = createIcon("M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9");
export const ExternalIcon = createIcon("M14 3h7v7M21 3l-7 7M18 13v10a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h10");
export const ImageIcon = createIcon("M3 3h18v18H3zM8 8l4 4-4 4M16 16l-4-4 4-4");
export const PlusIcon = createIcon("M12 5v14M5 12h14");
export const SearchIcon = createIcon("M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35");
export const TrashIcon = createIcon("M4 7h16M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M6 7l1 13h10l1-13");
export const EditIcon = createIcon("M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z");
export const EyeIcon = createIcon("M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 15a3 3 0 100-6 3 3 0 000 6z");
export const EyeOffIcon = createIcon("M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22");
export const XIcon = createIcon("M6 6l12 12M18 6L6 18");
export const CheckIcon = createIcon("M5 13l4 4L19 7");
export const ChevronDownIcon = createIcon("M6 9l6 6 6-6");
export const WarningIcon = createIcon("M12 3L2 21h20L12 3zM12 10v4M12 17h.01");
export const AlertIcon = createIcon("M12 9v4M12 17h.01M10.3 3.9L1.8 19a2 2 0 001.2 3h17a2 2 0 001.2-3L13.7 3.9a2 2 0 00-3.4 0z");
export const MailIcon = createIcon("M4 4h16v13H4zM22 7l-10 6L2 7");
export const Settings2Icon = createIcon("M12 15a3 3 0 100-6 3 3 0 000 6zM12 3a9 9 0 0018 9M5 14h14");
export const StarIcon = createIcon("M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z");
