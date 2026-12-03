# Project 2 - Infinite Scroll

## Overview

This project is part of my learning journey through *ZeroToMatery - JavaScript Web Projects: 20 Projects to Build Your Portfolio* during the BSS Software Engineering Internship.

The objective was to create an image gallery that continuously loads additional photos from the Unsplash API as users scroll down the page. The project focuses on working with external APIs, dynamically generating HTML elements and detecting scroll positions to implement infinite scrolling.

## Course Information

- **Course:** ZeroToMatery - JavaScript Web Projects: 20 Projects to Build Your Portfolio
- **Phase:** Phase 4 - JavaScript
- **Module:** Module 4
- **Project:** Infinite Scroll

## Live Demo

[**View the Project Website**](https://infinite-scroll-is.vercel.app/)

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Unsplash API
- Fetch API
- Async/Await

## Features

- Dynamic image gallery populated with photos from Unsplash.
- Initial loading of 40 random photos.
- Automatic loading of additional photos when scrolling near the bottom of the page.
- Clickable images linking to their respective Unsplash pages.
- Image descriptions used for alternative text and image titles.
- Loading animation while images are being loaded.
- Responsive image gallery layout for smaller screens.

## Concepts Practised

- JavaScript DOM manipulation and dynamic element creation.
- Fetch API for retrieving photos from an external API.
- Asynchronous JavaScript using `async/await`.
- JavaScript arrays and array iteration using `forEach()`.
- Creating HTML elements using `document.createElement()`.
- Setting multiple element attributes dynamically.
- Appending elements to the DOM using `appendChild()`.
- JavaScript event listeners for image loading.
- Tracking image loading progress using counters.
- Detecting scroll position using the window scroll event.
- Conditional logic for controlling additional API requests.
- JavaScript `try...catch` for error handling.
- CSS fixed positioning and responsive media queries.

## Implementation Notes

The application retrieves random photos from the Unsplash API in batches of 40. The returned photo data is stored in a JavaScript array, and image elements are dynamically created and appended to the gallery. Each image is wrapped in a link that opens its corresponding Unsplash page in a new tab. The application tracks the number of loaded images and hides the loading indicator once all images in the current batch have finished loading. A scroll event listener checks whether the user is approaching the bottom of the page and triggers another API request when the application is ready to load more photos.