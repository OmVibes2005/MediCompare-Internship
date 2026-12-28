
# MediCompare – Smart Hospital Service Comparison System

## Project Overview

MediCompare is a web-based application designed to help people compare diagnostic service prices across different hospitals and diagnostic centres in Dehradun. It aims to make diagnostic price information more accessible and help users make informed decisions.

The application focuses on services such as Blood Tests, X-Rays, MRI Scans, CT Scans and Ultrasound.

## Target Users

- People looking for diagnostic services.
- People who want to compare diagnostic service prices across hospitals and diagnostic centres.

## Core Features

1. Hospital and diagnostic-centre discovery.
2. Diagnostic service price comparison.
3. Hospital information and ratings.
4. Distance calculation to help users find nearby centres.
5. Display of price sources and last-updated dates.

## AI Feature

### AI-Powered Price Comparison Assistant

An AI-powered assistant that analyses available diagnostic service prices and summarises the cheapest suitable options based on the user's selected service and location.

The assistant will help users understand price differences and make informed comparisons. It will not provide medical diagnosis or treatment advice.

## Price Data Strategy

MediCompare will use a seeded sample dataset containing hospital and diagnostic-centre information and their diagnostic service prices.

- Sample diagnostic centres and service prices will be stored in the MySQL database.
- Each price record will include its data source and last-updated date.
- Sample prices will be clearly labelled as demonstration data.
- AI recommendations will be generated using the available sample pricing data.

The initial project scope does not include automated web scraping or provider price submissions.

## Technology Stack

- Frontend: React.js
- Backend: Java Spring Boot
- Database: MySQL
- AI Service: Python FastAPI
- Version Control: Git and GitHub

## Project Status

Project scope revised according to mentor feedback. Proof of Concept (PoC) approval is pending.

Development is planned as part of a 10-week internship.
