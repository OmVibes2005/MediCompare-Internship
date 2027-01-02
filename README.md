
# MediCompare – Smart Hospital Service Comparison System

## Project Overview

MediCompare is a web-based diagnostic service price comparison platform designed to help people explore and compare diagnostic test prices across different hospitals and diagnostic centres in Dehradun.

The main goal is to make diagnostic price information more accessible and help users make informed comparisons before choosing a diagnostic centre.

The platform focuses on diagnostic services such as Blood Tests, X-Rays, MRI Scans, CT Scans and Ultrasound.

## Target Users

- People looking for diagnostic services.
- Users who want to compare diagnostic test prices across hospitals and diagnostic centres.
- People looking for affordable diagnostic service options in their area.

## Core Features

1. Hospital and diagnostic-centre discovery.
2. Diagnostic service price comparison.
3. Hospital and diagnostic-centre information.
4. Display of sample prices with their sources and last-updated dates.
5. Location-based comparison of available diagnostic centres.
6. AI-powered summaries of suitable price comparison options.

## AI Feature

### AI-Powered Price Comparison Assistant

MediCompare will include an AI-powered assistant that analyses available diagnostic service prices and summarises the cheapest suitable options based on the user's selected diagnostic service and location.

The assistant will help users:

- Understand price differences between diagnostic centres.
- Identify lower-cost available options.
- Get simple summaries of diagnostic price comparisons.

The AI integration is planned using the Gemini API.

The assistant will focus only on price comparison and will not provide medical diagnosis, treatment recommendations or medical advice.

## Price Data Strategy

The initial version of MediCompare will use a seeded sample dataset containing diagnostic centres, services and their prices.

- Sample diagnostic centres and service prices will be stored in a MySQL database.
- Each price record will include its source name or URL and last-updated date.
- Sample prices will be clearly labelled as demonstration data.
- AI summaries will be generated using the available sample pricing information.
- Sample prices will not be presented as verified live market prices.

The initial project scope does not include automated web scraping or diagnostic-centre price submissions.

## Technology Stack

- **Frontend:** React.js, Vite, Tailwind CSS
- **Backend:** Java Spring Boot
- **Database:** MySQL
- **AI Integration:** Gemini API (planned)
- **Routing:** React Router
- **Icons:** Lucide React
- **Version Control:** Git and GitHub

## Project Structure

```text
MediCompare-Internship/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   └── README.md
│
├── backend/
│   └── README.md
│
├── .gitignore
└── README.md
```

## Project Status

The project scope has been revised according to mentor feedback.

The current development phase focuses on building the responsive frontend, establishing the project structure and preparing the diagnostic price comparison functionality.

The initial version will use demonstration pricing data. Backend development, database integration and Gemini API integration are planned next.

Proof of Concept (PoC) approval is pending.

The project is being developed as part of a 10-week internship.

## Future Scope

- Integration of the Java Spring Boot backend.
- MySQL database integration for diagnostic centre and price records.
- Gemini API integration for AI-powered price comparison summaries.
- Improved location-based diagnostic centre discovery.
- Integration of verified diagnostic pricing information in future versions.
