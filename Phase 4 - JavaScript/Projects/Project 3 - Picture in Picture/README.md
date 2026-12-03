# Project 3 - Picture in Picture

## Overview

This project is part of my learning journey through *ZeroToMatery - JavaScript Web Projects: 20 Projects to Build Your Portfolio* during the BSS Software Engineering Internship.

The objective was to create a Picture-in-Picture application that allows users to select a screen or window to share and display its video stream in a floating Picture-in-Picture window. The project focuses on working with browser media APIs and controlling video playback through JavaScript.

## Course Information

- **Course:** ZeroToMatery - JavaScript Web Projects: 20 Projects to Build Your Portfolio
- **Phase:** Phase 4 - JavaScript
- **Module:** Module 5
- **Project:** Picture in Picture

## Live Demo

[**View the Project Website**](https://picture-in-picture-pip.vercel.app/)

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Screen Capture API
- Picture-in-Picture API
- MediaStream API

## Features

- Screen or window selection through the browser's media-sharing prompt.
- Capturing a selected display as a media stream.
- Video playback using the captured media stream.
- Picture-in-Picture functionality to display the video in a floating window.
- Start button to activate Picture-in-Picture mode.
- Button temporarily disabled while Picture-in-Picture is being activated.
- Custom-styled interface with interactive button effects.

## Concepts Practised

- JavaScript DOM selection and manipulation.
- JavaScript event listeners and event handling.
- Asynchronous JavaScript using `async/await`.
- JavaScript `try...catch` for error handling.
- Browser Screen Capture API using `navigator.mediaDevices.getDisplayMedia()`.
- Working with `MediaStream` objects.
- Assigning media streams to video elements using `srcObject`.
- Handling video metadata loading using `onloadedmetadata`.
- Video playback using the `play()` method.
- Picture-in-Picture API using `requestPictureInPicture()`.
- Managing button states using the `disabled` property.
- Working with browser media permissions and user interaction.

## Implementation Notes

The application uses the Screen Capture API to request permission from the user to select a screen, window or browser tab for sharing. The selected media stream is assigned to the HTML video element through its `srcObject` property. Once the video metadata is loaded, playback begins automatically. Clicking the Start button requests Picture-in-Picture mode through the browser's Picture-in-Picture API, allowing the selected video stream to appear in a separate floating window. The button is temporarily disabled while the Picture-in-Picture request is being processed.