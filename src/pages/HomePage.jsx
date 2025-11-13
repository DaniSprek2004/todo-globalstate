import React from "react";
import { Link } from "react-router-dom";
import { useGlobalState } from "../GlobalState.jsx";

function HomePage() {
  const { todos = [] } = useGlobalState();

  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <section className="page">
      <div className="home-hero">
        <h1>Welcome to Your Daily TODOs</h1>
        <p className="home-tagline">
          A tiny app to keep track of the things that matter today.
        </p>

        <div className="home-stats">
          <div className="home-badge">
            <span className="home-badge-label">Total tasks</span>
            <span className="home-badge-value">{total}</span>
          </div>
          <div className="home-badge">
            <span className="home-badge-label">Pending</span>
            <span className="home-badge-value">{pending}</span>
          </div>
          <div className="home-badge">
            <span className="home-badge-label">Completed</span>
            <span className="home-badge-value">{completed}</span>
          </div>
        </div>

        <Link to="/todo" className="home-cta">
          Open my TODO list
        </Link>
      </div>

      <div className="home-features">
        <h2>What you can do</h2>
        <ul>
          <li>Add new tasks for your day.</li>
          <li>Edit tasks when plans change.</li>
          <li>Mark tasks as done to track your progress.</li>
          <li>Remove tasks you no longer need.</li>
        </ul>
      </div>
    </section>
  );
}

export default HomePage;
