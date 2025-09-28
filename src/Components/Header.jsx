export default function Header({ siteName = "CodeCraft" }) {
    return (
      <header>
        <h1 id="header-cust">
          Welcome to the <span id="special">{siteName}</span> Labs Intranet
        </h1>
        <nav>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Employee Management</a></li>
            <li><a href="#">JS Sandbox</a></li>
          </ul>
        </nav>
      </header>
    );
  }