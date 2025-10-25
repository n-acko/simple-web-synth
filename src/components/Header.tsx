import { Outlet } from "react-router";
import { Link } from "react-router";

export default function Header() {
  return (
    <>
      <header className="max-w-5xl mx-auto bg-red-300 flex flex-row justify-between p-5">
        <Link to="/">Home</Link>
        <nav className="flex flex-row gap-5">
          <Link to="webgl">WebGL</Link>
          <Link to="about">About</Link>
          <Link to="synth">Synth</Link>
          <Link to="testPage">TestPage</Link>
        </nav>
      </header>
      <Outlet />
    </>
  );
}
