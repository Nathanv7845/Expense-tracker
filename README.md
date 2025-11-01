# 💰 Expense Tracker App

A modern, responsive expense tracking application built with React.js and Vite.

## Features

- ✅ Add expenses with description, amount, and category
- ✅ View all expenses in a clean list format
- ✅ Delete expenses
- ✅ View expense summary (total, count, top category)
- ✅ Beautiful, modern UI with gradient design

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
expense-tracker/
├── src/
│   ├── components/
│   │   ├── ExpenseForm.jsx      # Form to add new expenses
│   │   ├── ExpenseList.jsx       # List of all expenses
│   │   ├── ExpenseSummary.jsx    # Summary statistics
│   │   └── *.css                 # Component styles
│   ├── App.jsx                   # Main app component
│   ├── App.css                   # App styles
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
├── index.html                    # HTML template
├── vite.config.js               # Vite configuration
└── package.json                 # Dependencies
```

## Technologies Used

- React 18
- Vite
- CSS3 (with modern features)

## Future Enhancements

- Local storage persistence
- Edit expenses
- Filter by category
- Date range filtering
- Charts and visualizations
- Export to CSV/PDF

