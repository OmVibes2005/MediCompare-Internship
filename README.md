# MediCompare – Smart Hospital Service Comparison System

## Project Overview

MediCompare is a web-based application designed to help people compare diagnostic service prices across different hospitals and diagnostic centres. It aims to make healthcare service price information more accessible and help users make informed decisions.

The application focuses on diagnostic services such as blood tests, X-rays, MRI scans, CT scans and ultrasound.

## Target Users

- People looking for diagnostic services.
- People who want to compare diagnostic service prices across hospitals.

## Core Features

1. Nearby hospital discovery.
2. Diagnostic service price comparison across hospitals.
3. Hospital information and ratings.
4. Distance calculation to help users find nearby hospitals.

## AI Feature

An AI-powered chatbot that helps users navigate MediCompare and understand its features. It will provide application-related assistance only and will not provide medical diagnosis or treatment advice.

## Price Data Sources and Collection

MediCompare will use two methods to collect diagnostic service prices:

**1. Automated Price Collection**
- Collect publicly available prices from official hospital and diagnostic-centre websites.
- Extract information from published rate cards where automated collection is permitted.
- Store the source URL and collection date for each price record.

**2. Provider Price Submission**
- Hospitals and diagnostic centres will be able to submit their diagnostic service prices.
- Providers can update their prices when changes occur.
- Submitted prices will undergo administrator review before publication.

**Initial Online Source Candidates**
- Aarna Diagnostic Centre – potential source of published diagnostic test prices.
- AMPATH Labs – potential source of published pathology test prices.

These are initial source candidates. Their prices have not yet been collected or independently verified for MediCompare. Additional sources may be included as reliable information becomes available.

**Price Verification**

Each price record will include its source, collection date and verification status. Sample and unverified prices will be clearly labelled and will not be presented as confirmed prices.

Clearly labelled sample data will be used during initial development and testing.

## Technology Stack

- Frontend: React.js
- Backend: Java Spring Boot
- Database: MySQL
- AI Integration: External AI API
- Version Control: Git and GitHub

## Project Status

Project scope revised according to mentor feedback. Proof of Concept (PoC) approval is pending. Development is planned as part of a 10-week internship.