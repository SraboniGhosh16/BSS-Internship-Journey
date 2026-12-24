# Project 1 - Quote Generator

## Overview

This project is part of my learning journey through *ZeroToMatery - JavaScript Web Projects: 20 Projects to Build Your Portfolio* during the BSS Software Engineering Internship.

The objective was to build a quote generator that retrieves quotes from an external API, displays a randomly selected quote with its author and allows users to share quotes through Twitter.

## Course Information

- **Course:** ZeroToMatery - JavaScript Web Projects: 20 Projects to Build Your Portfolio
- **Phase:** Phase 4 - JavaScript
- **Module:** Module 3
- **Project:** Quote Generator

## Live Demo

[**View the Project Website**](https://quotegenerator-qg.vercel.app/)

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Fetch API
- Async/Await
- Font Awesome
- Google Fonts
- Quotes API

## Features

- Random quote generation using an external API.
- Display of quotes along with their authors.
- Fallback author name when the API does not provide one.
- Different font sizes for longer quotes.
- New Quote button to generate another random quote.
- Twitter sharing button to share the displayed quote.
- Loading spinner while retrieving quotes.
- Responsive layout for smaller screens.

## Concepts Practised

- JavaScript DOM selection and manipulation.
- JavaScript arrays and random number generation.
- Fetch API for retrieving external data.
- Asynchronous JavaScript using `async/await`.
- JavaScript `try...catch` for error handling.
- Updating HTML content using `textContent`.
- Dynamically adding and removing CSS classes.
- JavaScript event listeners and event handling.
- Opening external URLs using `window.open()`.
- CSS animations using `@keyframes`.
- CSS responsive media queries.

## Implementation Notes

The application retrieves a collection of quotes from an external JSON API using the Fetch API and stores the response in a JavaScript array. A random quote is selected from the collection whenever the New Quote button is clicked. The displayed author is replaced with "Unknown" when the API does not provide an author name, while longer quotes receive a smaller font size through a dynamically applied CSS class. A loading spinner is displayed during the initial API request, and the Twitter sharing button opens a pre-populated sharing URL containing the current quote and author.