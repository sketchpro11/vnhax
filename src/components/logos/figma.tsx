export default function Figma(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="36"
      fill="none"
      viewBox="0 0 24 36"
      {...props}
    >
      <path
        fill="currentColor"
        d="M12 36c3.314 0 6-2.686 6-6v-6h-6a6 6 0 0 1 0-12h6V6a6 6 0 1 1 12 0v6h-6a6 6 0 1 0 0 12h6v6a6 6 0 0 1-6 6H12Zm0-12a6 6 0 1 1 0-12 6 6 0 0 1 0 12Z"
      ></path>
    </svg>
  );
}
