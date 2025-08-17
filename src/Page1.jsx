import React, { Component } from 'react'
import './css/Page1.css'
import axios from 'axios';

export default class Page1 extends Component {
    constructor(props) {
    super(props);
    this.state = {
      city: '',
      weather: null
    };
  }

  handleChange = (e) => {
    this.setState({ city: e.target.value });
  };

  getWeather = () => {
    const apiKey = '553ad2db1da374f9c69f1aea8003c589'; // Replace with your OpenWeatherMap API key
    axios
      .get("https://api.openweathermap.org/data/2.5/weather?q=${this.state.city}&appid=${apiKey}&units=metric")
      .then((res) => {
        this.setState({ weather: res.data });
      });
  };
  render() {
    return (
      <div>
        <h1>Weather App</h1>
        <input type="text" placeholder="Enter city" onChange={this.handlechange}/>
        <button onClick={this.getWeather}>Get Weather</button>
        {this.state.Weather &&(
            <div>
            <h2>{this.state.Weather.name}</h2>
            <p>temperature:{this.state.Weather.main.temp}</p>
            <p>{this.state.Weather.Weather[0].description}</p>
            </div>
        )

        }
      </div>
    )
  }
}
