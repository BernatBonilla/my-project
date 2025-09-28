// src/App.jsx
import "./App.css";
import Header from "./Components/Header";
import Section from "./Components/Section";
import Foot from "./Components/Foot";

export default function App() {
  // Dynamic page title with your name
  const myName = "Bernat"; 
  document.title = `Welcome ${myName} to CodeCraft Intranet`;

  return (
    <>
      <Header siteName="CodeCraft" />

      {/* Highlights section */}
      <Section title="Highlights">
        <h3>Remember to live out our values</h3>
        <ol>
          <li>Relentless Learning and Growth</li>
          <li>Creative Problem Solving</li>
          <li>Curiosity-Driven Exploration</li>
        </ol>
      </Section>

      {/* Upcoming Events section */}
      <Section title="Upcoming Events">
        <ul>
          <li><b>Feb 7: </b>Employee Hack-a-ston</li>
          <li><b>Mar 7: </b>Food Bank Volunteering</li>
          <li><b>Apr 4: </b>Company Retreat</li>
        </ul>
      </Section>

      {/* Latest Event section */}
      <Section title="Latest Event">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. 
          Omnis animi laudantium eos atque sed debitis eum deleniti cumque saepe aut
          voluptatibus, dolores commodi corporis quibusdam numquam perferendis,
          molestias tenetur suscipit!
        </p>
        <img
          src="https://plus.unsplash.com/premium_photo-1709247069711-068d383b8497?q=80&w=2970&auto=format&fit=crop"
          style={{ width: "35%" }}
          alt="Kickball outing"
        />
        <img
          src="https://plus.unsplash.com/premium_photo-1661429511577-b165fc04718f?q=80&w=2971&auto=format&fit=crop"
          style={{ width: "35%" }}
          alt="Happy Hour"
        />
      </Section>

      <Foot />
    </>
  );
}