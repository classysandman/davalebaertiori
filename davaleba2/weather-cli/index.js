#!/usr/bin/env node

const { program } = require("commander");
const chalk = require("chalk");
const fetch = require("node-fetch");

const API_KEY = "895284fb2d2c50a520ea537456963d9c";

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

  const res = await fetch(url);
  const data = await res.json();

  if (data.cod === "404") {
    console.log(chalk.red(`Error: City "${city}" not found.`));
    process.exit(1);
  }

  console.log(chalk.bold.cyan(`\n Weather in ${data.name}, ${data.sys.country}`));
  console.log(chalk.yellow(`  Condition  : ${data.weather[0].description}`));
  console.log(chalk.green(`  Temperature: ${data.main.temp}°C (feels like ${data.main.feels_like}°C)`));
  console.log(chalk.blue(`  Humidity   : ${data.main.humidity}%`));
  console.log(chalk.magenta(`  Wind       : ${data.wind.speed} m/s`));
  console.log();
}

program
  .name("weather-cli")
  .version("1.0.0")
  .argument("<city>", "City name")
  .action((city) => {
    getWeather(city);
  });

program.parse(process.argv);