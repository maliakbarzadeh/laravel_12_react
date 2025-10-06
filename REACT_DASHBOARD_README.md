# Laravel React Dashboard

A modern dashboard application built with Laravel 12 and React 19, featuring authentication and a responsive dashboard interface.

## Features

- 🔐 **Authentication**: Secure login system using Laravel Sanctum
- 📊 **Dashboard**: Interactive dashboard with statistics and charts
- 📱 **Responsive Design**: Mobile-friendly interface using Tailwind CSS
- 🚀 **Modern Stack**: Laravel 12 + React 19 + Vite
- 🎨 **Beautiful UI**: Clean and modern design with Tailwind CSS

## Demo Credentials

- **Email**: admin@example.com
- **Password**: password

## Installation & Setup

### Prerequisites

- PHP 8.2 or higher
- Node.js 18 or higher
- Composer
- SQLite (or your preferred database)

### Installation Steps

1. **Clone and Install Dependencies**
   ```bash
   cd /path/to/your/project
   composer install
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

3. **Database Setup**
   ```bash
   php artisan migrate
   php artisan db:seed
   ```

4. **Build Assets**
   ```bash
   npm run build
   ```

5. **Start Development Server**
   ```bash
   php artisan serve --port=8080
   ```

## Development

### For Development with Hot Reload

1. **Start Laravel Server**
   ```bash
   php artisan serve --port=8080
   ```

2. **Start Vite Development Server** (in another terminal)
   ```bash
   npm run dev
   ```

### Project Structure

```
├── app/
│   ├── Http/Controllers/
│   │   └── AuthController.php          # Authentication API endpoints
│   └── Models/
│       └── User.php                    # User model with Sanctum traits
├── database/
│   └── seeders/
│       └── DemoUserSeeder.php          # Demo user creation
├── resources/
│   ├── js/
│   │   ├── app.jsx                     # Main React application
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx         # Authentication context
│   │   └── components/
│   │       ├── Login.jsx               # Login page component
│   │       ├── Dashboard.jsx           # Main dashboard
│   │       ├── ProtectedRoute.jsx      # Route protection
│   │       ├── Header.jsx              # Dashboard header
│   │       ├── Sidebar.jsx             # Navigation sidebar
│   │       ├── DashboardStats.jsx      # Statistics cards
│   │       └── RecentActivity.jsx      # Activity feed
│   └── views/
│       └── welcome.blade.php           # Single page app entry
└── routes/
    ├── api.php                         # API routes for authentication
    └── web.php                         # Catch-all route for React Router
```

## API Endpoints

### Authentication
- `POST /api/login` - User login
- `POST /api/logout` - User logout (requires auth)
- `GET /api/user` - Get authenticated user (requires auth)
- `POST /api/register` - User registration

## React Components

### Authentication Flow
1. **AuthContext** - Manages authentication state globally
2. **ProtectedRoute** - Protects dashboard routes from unauthorized access
3. **Login** - Handles user login with form validation

### Dashboard Features
1. **Header** - Navigation bar with user menu and logout
2. **Sidebar** - Navigation menu with different sections
3. **DashboardStats** - Key metrics and statistics cards
4. **RecentActivity** - Timeline of recent user activities

## Technologies Used

- **Backend**: Laravel 12, PHP 8.4, SQLite
- **Frontend**: React 19, React Router DOM
- **Styling**: Tailwind CSS 4
- **Build Tool**: Vite 7
- **Authentication**: Laravel Sanctum
- **HTTP Client**: Axios

## Security Features

- CSRF protection
- API token authentication with Sanctum
- Password hashing
- Input validation
- Protected routes

## Customization

### Adding New Dashboard Widgets
1. Create a new component in `resources/js/components/`
2. Import and add it to the Dashboard component
3. Style using Tailwind CSS classes

### Adding New API Endpoints
1. Add routes to `routes/api.php`
2. Create controller methods in appropriate controllers
3. Update React components to consume the new endpoints

## Troubleshooting

### Common Issues

1. **Port already in use**: Use a different port with `--port=XXXX`
2. **Database errors**: Run `php artisan migrate:fresh --seed`
3. **Asset not found**: Run `npm run build`
4. **Authentication issues**: Clear browser local storage and try again

### Development Commands

```bash
# Reset database
php artisan migrate:fresh --seed

# Clear caches
php artisan cache:clear
php artisan config:clear
php artisan route:clear

# Rebuild assets
npm run build

# Check for errors
php artisan route:list
npm run build -- --mode development
```

## License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).