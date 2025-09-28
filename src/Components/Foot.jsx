// src/Components/Foot.jsx
export default function Foot() {
    const year = new Date().getFullYear();
    return (
      <footer>
        <p>&copy; {year} CodeCraft Labs. All rights reserved.</p>
      </footer>
    );
  }