export default function ShadcnUi(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="32"
      height="32"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      {...props}
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.48"
        d="m27.76 16.56l-11.2 11.2m8.96-23.52L4.24 25.52"
      />
    </svg>
  );
}
