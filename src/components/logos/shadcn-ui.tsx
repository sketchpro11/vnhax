export default function ShadcnUi(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="34"
      height="34"
      fill="none"
      viewBox="0 0 34 34"
      {...props}
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.8"
        d="M21.25 12.75 32.3 2.833m-11.05 9.917v-8.5h8.5M1.7 32.3l11.05-11.05m-2.55-8.5v8.5h8.5"
      ></path>
    </svg>
  );
}
