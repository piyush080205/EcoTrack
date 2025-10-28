# EcoTrack - Carbon Footprint Tracker

EcoTrack is a responsive web application that helps individuals track and reduce their carbon footprint. This application provides insights into your environmental impact and suggests ways to live more sustainably.

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- npm (v8 or higher) or Yarn
- Git (optional, for version control)

## Getting Started

### 1. Clone the Repository (if not already done)
```bash
git clone <repository-url>
cd EcoTrack
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Environment Variables
Create a `.env` file in the root directory and add the following variables:
```env
NODE_ENV=development
PORT=5001  # or any available port of your choice
```

## Running the Application

### Development Mode
To start the development server:
```bash
# Install Vite CLI globally if not already installed
npm install -g vite

# Start the development server
vite
```

The application will be available at: [http://localhost:5173](http://localhost:5173)

### Production Build
To create a production build:
```bash
npm run build
```

To start the production server:
```bash
npm start
```

## Project Structure

```
EcoTrack/
├── client/              # Frontend source code
├── server/              # Backend server code
├── shared/              # Shared code between frontend and backend
├── attached_assets/     # Static assets
├── public/              # Publicly accessible files
├── package.json         # Project dependencies and scripts
└── vite.config.ts       # Vite configuration
```

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Create a production build
- `npm start` - Start the production server
- `npm run check` - Run TypeScript type checking
- `npm run db:push` - Push database schema changes

## Technologies Used

- **Frontend**: React, TypeScript, Vite
- **Styling**: TailwindCSS
- **Backend**: Node.js, Express
- **Database**: (Specify if any)
- **UI Components**: Radix UI

## Contributing

1. Fork the repository
2. Create a new branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -am 'Add some feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Create a new Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, please open an issue in the GitHub repository or contact the development team.
