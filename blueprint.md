# Project Blueprint: Skye's Word Adventure!

## Overview

This document outlines the plan and progress for creating a fun and engaging English learning application for a 3.5-year-old girl named Skye. The app is designed to run on an older iPad (iOS 12.5.7) but is built as a responsive web application. The primary goal is to create an enjoyable and motivating experience that sparks interest in learning English vocabulary through interactive games and a rewarding sense of progression.

## Core Features

- **Visually Appealing & Kid-Friendly Interface:** The app features a vibrant, playful, and modern design with a sky-and-clouds theme to capture a child's attention.
- **User Profiles:** The app supports multiple user profiles, allowing each child to have their own progress and rewards saved locally.
- **Interactive Learning Games:** Simple, image-based multiple-choice games are used to teach basic English vocabulary across various categories.
- **Spaced Repetition & Review:** The app implements the Ebbinghaus forgetting curve to create a personalized review schedule for each user, reinforcing learned vocabulary at optimal times. A "Review" category automatically appears when words are due for practice.
- **Star-Based Reward System:** Children earn stars for completing learning categories, which can be used to unlock rewards.
- **Reward Page:** A dedicated page displays all available stickers and themes, showing which ones have been unlocked and how many more stars are needed for the others.
- **Immediate Feedback & Rewards:** The app provides instant sound and visual feedback for correct/incorrect answers and celebratory confetti for completing a category.
- **Text-to-Speech:** Words are spoken aloud to help with pronunciation and auditory learning.
- **Mobile-First Design:** The layout is fully responsive and optimized for a seamless experience on both mobile phones and tablets like the iPad.
- **Easy Navigation:** The user interface is simple and intuitive for a young child to navigate.

## Design and Style Guide

- **Color Palette:** A cheerful palette of pink, blue, and yellow is used, with soft backgrounds and vibrant accents.
- **Typography:** Uses 'Fredoka One' for titles and 'Baloo 2' for body text, which are fun, rounded, and highly legible fonts.
- **Iconography:** Employs emojis and clear icons to represent categories and actions.
- **Animations:** Subtle animations on the background, buttons, and titles create a dynamic and engaging user experience.

## Tech Stack

- **Frontend:** React (with Vite)
- **Routing:** React Router (`react-router-dom`)
- **Styling:** CSS with modern features (custom properties, flexbox, grid).
- **Animations:** `canvas-confetti` library.

## Development Plan

### Phase 1: Core Functionality & UI

- **[Done]** Create `blueprint.md` to document the project.
- **[Done]** Design and implement a kid-friendly UI with a cohesive theme.
- **[Done]** Create a `CategorySelection` component for choosing learning topics.
- **[Done]** Implement routing with `react-router-dom`.
- **[Done]** Create a `LearningGame` component with dynamic data loading.
- **[Done]** Ensure the app is fully mobile-responsive.
- **[Done]** Add `canvas-confetti` for celebrations.

### Phase 2: User System & Rewards

- **[Done]** Create a user management system (`users.js`) using local storage to handle multiple profiles.
- **[Done]** Implement a `UserSelection` component for creating and logging into profiles.
- **[Done]** Integrate user authentication into the main app flow, protecting routes.
- **[Done]** Implement a star-based reward system where users earn stars after completing a game.
- **[Done]** Create a `Reward` component and page to display all available and unlocked rewards.
- **[Done]** Add logout functionality.

### Phase 3: Advanced Learning & Content

- **[Done]** Add multiple learning categories and a rich set of vocabulary items (`data.js`).
- **[Done]** Incorporate text-to-speech for word pronunciation.
- **[Done]** Implement a spaced repetition system based on the Ebbinghaus forgetting curve to track word strength and schedule reviews.
- **[Done]** Create a dynamic "Review" mode that appears when words are due for practice.

### Phase 4: Finalization

- **[Upcoming]** Perform final testing and refactor the code for bugs and improvements.
- **[Upcoming]** Deploy the application.

## Current Status

The application now includes an advanced, personalized learning system. It successfully tracks user progress, schedules words for review using a spaced repetition algorithm, and provides a dedicated "Review" mode. All core features are implemented, and the content is rich and varied. The final steps are to conduct thorough testing and deploy the application.
