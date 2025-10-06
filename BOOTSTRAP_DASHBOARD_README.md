# Laravel React Dashboard with Bootstrap

A modern dashboard application built with Laravel 12 and React 19, featuring authentication and a responsive dashboard interface using **Bootstrap 5** instead of Tailwind CSS.

## Features

- 🔐 **Authentication**: Secure login system using Laravel Sanctum
- 📊 **Dashboard**: Interactive dashboard with statistics and charts
- 📱 **Responsive Design**: Mobile-friendly interface using **Bootstrap 5**
- 🚀 **Modern Stack**: Laravel 12 + React 19 + Vite + Bootstrap 5
- 🎨 **Beautiful UI**: Clean and modern design with Bootstrap components

## Demo Credentials

- **Email**: admin@example.com
- **Password**: password

## What Changed: Tailwind → Bootstrap

### Removed:
- `tailwindcss` package
- `@tailwindcss/vite` plugin
- Tailwind configuration
- All Tailwind CSS classes

### Added:
- `bootstrap` package  
- `@popperjs/core` (Bootstrap dependency)
- Bootstrap CSS and JavaScript imports
- Bootstrap utility classes and components

### Key Bootstrap Features Used:
- **Grid System**: `row`, `col-*` classes for responsive layouts
- **Cards**: `.card`, `.card-body`, `.card-title` for content containers
- **Buttons**: `.btn`, `.btn-primary`, `.btn-outline-*` for actions
- **Forms**: `.form-control`, `.form-label` for form elements
- **Navigation**: `.nav`, `.nav-pills`, `.dropdown` for navigation
- **Utilities**: `.d-flex`, `.align-items-center`, `.text-*` for styling
- **Components**: `.badge`, `.alert`, `.spinner-border` for UI elements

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
│   ├── css/
│   │   └── app.css                     # Bootstrap imports and custom styles
│   ├── js/
│   │   ├── app.jsx                     # Main React application
│   │   ├── bootstrap.js                # Bootstrap JS and Axios setup
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx         # Authentication context
│   │   └── components/
│   │       ├── Login.jsx               # Login page (Bootstrap forms)
│   │       ├── Dashboard.jsx           # Main dashboard (Bootstrap grid)
│   │       ├── ProtectedRoute.jsx      # Route protection
│   │       ├── Header.jsx              # Dashboard header (Bootstrap navbar)
│   │       ├── Sidebar.jsx             # Navigation sidebar (Bootstrap nav)
│   │       ├── DashboardStats.jsx      # Statistics cards (Bootstrap cards)
│   │       └── RecentActivity.jsx      # Activity feed (Bootstrap list)
│   └── views/
│       └── welcome.blade.php           # Single page app entry
└── routes/
    ├── api.php                         # API routes for authentication
    └── web.php                         # Catch-all route for React Router
```

## Bootstrap Components Reference

### Used Bootstrap Classes

#### Layout & Grid:
- `container-fluid`, `row`, `col-*` - Responsive grid system
- `d-flex`, `align-items-center`, `justify-content-*` - Flexbox utilities

#### Components:
- `.card` - Content containers
- `.btn`, `.btn-primary`, `.btn-outline-*` - Buttons
- `.form-control`, `.form-label` - Form elements
- `.nav`, `.nav-pills` - Navigation
- `.dropdown` - Dropdown menus
- `.badge` - Status indicators
- `.alert` - Error messages
- `.spinner-border` - Loading spinners

#### Utilities:
- `text-*` - Text colors and alignment
- `bg-*` - Background colors
- `p-*`, `m-*` - Padding and margins
- `fw-*` - Font weights
- `h-*` - Typography scale

## API Endpoints

### Authentication
- `POST /api/login` - User login
- `POST /api/logout` - User logout (requires auth)
- `GET /api/user` - Get authenticated user (requires auth)
- `POST /api/register` - User registration

## React Components

### Bootstrap Integration
1. **Login Component** - Bootstrap forms, cards, and alerts
2. **Dashboard** - Bootstrap grid system and cards
3. **Header** - Bootstrap navbar and dropdown
4. **Sidebar** - Bootstrap navigation pills
5. **Stats Cards** - Bootstrap cards with badges
6. **Activity Feed** - Bootstrap list groups and badges

## Technologies Used

- **Backend**: Laravel 12, PHP 8.4, SQLite
- **Frontend**: React 19, React Router DOM
- **Styling**: **Bootstrap 5** (replaced Tailwind CSS)
- **Build Tool**: Vite 7
- **Authentication**: Laravel Sanctum
- **HTTP Client**: Axios

## Security Features

- CSRF protection
- API token authentication with Sanctum
- Password hashing
- Input validation
- Protected routes

## Bootstrap Customization

### Custom CSS Variables
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #6c757d;
    --success-color: #198754;
    --danger-color: #dc3545;
    --warning-color: #ffc107;
    --info-color: #0dcaf0;
    --light-color: #f8f9fa;
    --dark-color: #212529;
}
```

### Custom Styles
- Added custom font family
- Responsive utilities for mobile/desktop
- Custom hover effects on buttons
- Enhanced card shadows

## Migration from Tailwind

### Class Mapping Examples:
- `flex items-center` → `d-flex align-items-center`
- `bg-white shadow rounded` → `bg-white shadow rounded`
- `text-gray-600` → `text-muted`
- `font-bold` → `fw-bold`
- `text-lg` → `h5`
- `space-y-4` → `d-grid gap-3`
- `w-full` → `w-100`
- `hidden md:block` → `d-none d-md-block`

## Troubleshooting

### Common Issues

1. **Port already in use**: Use a different port with `--port=XXXX`
2. **Database errors**: Run `php artisan migrate:fresh --seed`
3. **Asset not found**: Run `npm run build`
4. **Bootstrap not loading**: Check imports in `app.jsx` and `bootstrap.js`
5. **Responsive issues**: Verify Bootstrap grid classes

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