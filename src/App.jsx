import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Checkbox from './components/checkbox'
import TodoApp from './components/todo'
import Hello from './components/hello'
import Just from './components/just'
import { Hey } from './components/just'
import { Bye } from './components/just'
import { version } from 'react'
import styles from "./App.module.css";
import { SimpleTitle } from './components/simpletitle'
import { StatefulExample } from './components/simpletitle'
import Counter from './components/counter'
import ControlledSelect from './ControlledSelect'
import AcceptTerms from './components/AcceptTerms'
import ParentAggregator from './ParentAggregator'
import ParentChild from './ParentChild'
import CounterUpdate from './CounterUpdate'
import WelcomeMessage from './WelcomeMessage'
import Timer from './Timer'
import NameAgeComponent from './NameAgeComponent'
import ProductCard from './components/ProductCard/ProductCard'
import ProductList from './components/ProductCard/ProductList'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './components/home'
import About from './components/about'
import Course from './components/course'
import { BrowserRouter as Router } from "react-router-dom";

function Child({ message }) {
  return <p>Message in Child == {message}</p>;
}

function Parent() {
  const text = "Data flows one way!";
  return <Child message={text} />;
}

function App() {

  return (
    <div className="container">
      <h1>React Js Training !!!</h1>
      <h2>React Routing</h2>
      <Router>
        <nav>
          <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
          <Link to="/about" style={{ marginRight: "10px" }}>About</Link>
          <Link to="/course" style={{ marginRight: "10px" }}>Course</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/course" element={<Course />} />
        </Routes>
      </Router>
      <hr />
      <ProductList />
      <div className="mt-4">
        <h1>Assignments Dashboard</h1>

        {/* Bootstrap Nav Tabs */}
        <ul className="nav nav-tabs" id="assignmentTabs" role="tablist">
          <li className="nav-item" role="presentation">
            <button className="nav-link active"
              id="counter-tab"
              data-bs-toggle="tab"
              data-bs-target="#counter"
              type="button"
              role="tab"
            >Counter </button>
          </li>

          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="select-tab"
              data-bs-toggle="tab"
              data-bs-target="#todo"
              type="button"
              role="tab"
            >
              ToDo List
            </button>
          </li>

          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="select-tab"
              data-bs-toggle="tab"
              data-bs-target="#select"
              type="button"
              role="tab"
            >
              Controlled Select
            </button>
          </li>

          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="simpletitle-tab"
              data-bs-toggle="tab"
              data-bs-target="#simpletitle"
              type="button"
              role="tab"
            >SimpleTitle
            </button>
          </li>

          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="parentchild-tab"
              data-bs-toggle="tab"
              data-bs-target="#parentchild"
              type="button"
              role="tab"
            > Parent/Child</button>
          </li>

          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="acceptTerms-tab"
              data-bs-toggle="tab"
              data-bs-target="#acceptTerms"
              type="button"
              role="tab">Accept Terms</button>
          </li>

          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="miscAssignments-tab"
              data-bs-toggle="tab"
              data-bs-target="#miscAssignments"
              type="button"
              role="tab">Misc Assignments</button>
          </li>

          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="parentChild-tab"
              data-bs-toggle="tab"
              data-bs-target="#parentChild"
              type="button"
              role="tab"
            >ParentChild
            </button>
          </li>

          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="parentAggregator -tab"
              data-bs-toggle="tab"
              data-bs-target="#parentAggregator "
              type="button"
              role="tab"
            > ParentAggregator</button>
          </li>

          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="welcome-tab"
              data-bs-toggle="tab"
              data-bs-target="#welcome"
              type="button"
              role="tab">
              componentDidMount
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="counterupdate-tab"
              data-bs-toggle="tab"
              data-bs-target="#counterupdate"
              type="button"
              role="tab">
              componentDidUpdate (no deps)
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="nameage-tab"
              data-bs-toggle="tab"
              data-bs-target="#nameage"
              type="button"
              role="tab">
              componentDidUpdate (with dependency)
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="timer-tab"
              data-bs-toggle="tab"
              data-bs-target="#timer"
              type="button"
              role="tab">
              componentWillUnmount
            </button>
          </li>
        </ul>

        {/* Tab Content */}
        <div className="tab-content mb-3" id="assignmentTabsContent">
          <div
            className="tab-pane fade show active"
            id="counter"
            role="tabpanel"
            aria-labelledby="counter-tab">
            <Counter />
          </div>

          <div className="tab-pane fade"
            id="todo" role="tabpanel" aria-labelledby="select-tab">
            <TodoApp />
          </div>

          <div
            className="tab-pane fade"
            id="select"
            role="tabpanel"
            aria-labelledby="select-tab">
            <ControlledSelect />
          </div>

          <div
            className="tab-pane fade"
            id="simpletitle"
            role="tabpanel"
            aria-labelledby="simpletitle-tab"
          >
            <SimpleTitle showTitle={true} title="Props Example: Hello World!" />
            <StatefulExample />
          </div>

          <div
            className="tab-pane fade"
            id="parentchild"
            role="tabpanel"
            aria-labelledby="parentchild-tab">
            <Parent />
          </div>

          <div
            className="tab-pane fade"
            id="acceptTerms"
            role="tabpanel"
            aria-labelledby="acceptTerms-tab">
            <AcceptTerms />
          </div>

          <div
            className="tab-pane fade"
            id="miscAssignments"
            role="tabpanel"
            aria-labelledby="miscAssignments-tab">
            <Hello />
            <Just />
            <Hey />
            <Bye />
            <p>Version: {version}</p>
            <Parent />

            <Checkbox />
          </div>

          <div
            className="tab-pane fade"
            id="parentChild"
            role="tabpanel"
            aria-labelledby="parentChild-tab">
            <h3>Component Communication Assignments</h3>
            <p>Parent Component to Child Communication via props. </p>
            <ParentChild />
          </div>

          <div
            className="tab-pane fade"
            id="parentAggregator"
            role="tabpanel"
            aria-labelledby="parentAggregator-tab">
            <h3>Component Communication Assignments</h3>
            <p>Multiple Children → Parent Aggregates Data </p>
            <ParentAggregator />
          </div>

          <div
            className="tab-pane fade show active"
            id="welcome"
            role="tabpanel"
            aria-labelledby="welcome-tab"
          > <WelcomeMessage />
          </div>

          <div
            className="tab-pane fade"
            id="counterupdate"
            role="tabpanel"
            aria-labelledby="counterupdate-tab"
          > <CounterUpdate />
          </div>

          <div
            className="tab-pane fade"
            id="nameage"
            role="tabpanel"
            aria-labelledby="nameage-tab"
          > <NameAgeComponent />
          </div>

          <div
            className="tab-pane fade"
            id="timer"
            role="tabpanel"
            aria-labelledby="timer-tab"
          > <Timer />
          </div>

        </div>
      </div>
    </div>

  )
}

export default App
