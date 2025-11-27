import { Link } from "react-router";

export default function Navbar() {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/user/mike">Profile 1</Link>
        </li>
        <li>
          <Link to="/user/joey">Profile 2</Link>
        </li>
        <li>
          <Link to="/user/larry">Profile 3</Link>
        </li>
      </ul>
    </nav>
  );
}
