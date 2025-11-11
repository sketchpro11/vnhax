export default function ReactLogo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="40"
      height="35"
      fill="none"
      viewBox="0 0 40 35"
      {...props}
    >
      <ellipse
        cx="19.999"
        cy="17.499"
        fill="currentColor"
        rx="3.79"
        ry="3.79"
      ></ellipse>
      <ellipse
        cx="19.999"
        cy="17.499"
        stroke="currentColor"
        strokeWidth="1.9"
        rx="10.83"
        ry="3.79"
      ></ellipse>
      <ellipse
        cx="19.999"
        cy="17.499"
        stroke="currentColor"
        strokeWidth="1.9"
        rx="3.79"
        ry="10.83"
        transform="rotate(60 19.999 17.499)"
      ></ellipse>
      <ellipse
        cx="19.999"
        cy="17.499"
        stroke="currentColor"
        strokeWidth="1.9"
        rx="3.79"
        ry="10.83"
        transform="rotate(-60 19.999 17.499)"
      ></ellipse>
    </svg>
  );
}
