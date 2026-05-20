import React, { Component } from "react";
import '../styles/App.css';
import HelloWorld from './HelloWorld.js'; 


class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  
  sayHello() {
    
    return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
  }
}

class App extends Component {
  render() {
    
    const person = new Person("John", 25);

    return (
      <div>
        <h1>My React App!</h1>
        
        
        <div style={{ textAlign: 'center', fontSize: '24px', fontWeight: 'bold' }}>
          <HelloWorld />
        </div>

        
        <p style={{ textAlign: 'center', fontSize: '20px', color: 'green', marginTop: '20px' }}>
          {person.sayHello()}
        </p>
      </div>
    );
  }
}

export default App;