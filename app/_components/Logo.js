import Link from "next/link";

function Logo({ location }) {
  return (
    <Link href="/" className="flex items-center gap-3 sm:gap-4 z-10 text-2xl sm:text-3xl whitespace-nowrap sm:mt-5">
      <span
        className={`${
          location == "header"
            ? "bg-primary-100"
            : "bg-primary-90"
        }  rounded-full text-md p-1.5 sm:p-2.5`}
      >
        <span className="flex h-10 w-10 sm:h-[50px] sm:w-[50px] items-center justify-center font-yesteryear text-3xl sm:text-4xl leading-none text-accent-100">
          LJ
        </span>
      </span>
      Laxita Jain
    </Link>
  );
}

export default Logo;
