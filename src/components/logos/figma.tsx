export default function Figma(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="32"
      height="32"
      fill="none"
      {...props}
    >
      <path
        opacity=".5"
        d="M12 10a4 4 0 0 0 4-4H8a4 4 0 0 0 4 4Z"
        fill="currentColor"
      />
      <path
        d="M8 2a4 4 0 0 0-4 4v4a4 4 0 0 0 4 4h4a4 4 0 0 0-4-4V2ZM12 10a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z"
        fill="currentColor"
      />
    </svg>
  );
}
