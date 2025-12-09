# Big Numbers Calculator for Idle/Clicker RPG Games

A comprehensive Next.js application that serves as a reference guide and calculator for "Big Numbers" used in Idle/Clicker RPG games.

## Features

- **Big Number Utility**: Converts scientific notation to Idle Game Notation
- **Reference Table**: Displays numbers from 1K to 1e150 with their abbreviations and full names
- **Live Calculator**: Instantly converts any number to game notation
- **Latin Prefix System**: Accurate naming for numbers beyond Decillion

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI**: Modern dark gaming dashboard design

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Number Notation Examples

- `1,000` → `1K` (Thousand)
- `1,000,000` → `1M` (Million)
- `1e30` → `1Q` (Quintillion)
- `1e129` → `1dQDR` (Duoquadragintillion)
- `5.5e42` → `5.5Tredecillion`

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Main page with calculator
│   └── globals.css     # Global styles
├── components/
│   └── NumberTable.tsx # Reference table component
└── lib/
    └── formatNumber.ts # Number formatting logic
```

## How It Works

The application uses a Latin prefix combination system for naming numbers:
- Basic suffixes: K, M, B, T
- Named -illions: Quadrillion through Decillion
- Latin prefixes: Un, Duo, Tre, etc. combined with base units

The logic accurately handles numbers up to 1e150 with proper naming conventions used in idle games.
