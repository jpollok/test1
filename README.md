# Leave Management System

A modern, responsive leave management system built with React, HTML, and CSS. This application allows employees to apply for leave and administrators to manage leave requests efficiently.

## Features

### For Employees
- **Dashboard**: View leave statistics and recent applications
- **Apply for Leave**: Submit new leave requests with validation
- **Leave History**: View all personal leave applications with filtering and sorting
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### For Administrators
- **Admin Dashboard**: Overview of all employee leave requests
- **Leave Management**: Approve or reject pending leave applications
- **Complete Leave History**: View and filter all employee leave requests
- **Status Updates**: Real-time status updates for leave applications

## Demo Credentials

### Administrator Account
- **Email**: admin@company.com
- **Password**: password
- **Role**: Can view and manage all employee leave requests

### Employee Accounts
- **Email**: john@company.com | **Password**: password
- **Email**: jane@company.com | **Password**: password
- **Role**: Can apply for leave and view personal leave history

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   ```bash
   cd testleavewebsite
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

### Building for Production

To create a production build:

```bash
npm run build
```

This will create a `build` folder with optimized production files.

## Project Structure

```
src/
├── components/
│   ├── Header.js              # Navigation header
│   ├── Header.css            # Header styles
│   ├── Dashboard.js          # Main dashboard
│   ├── Login.js              # Login component
│   ├── Login.css            # Login styles
│   ├── LeaveForm.js         # Leave application form
│   ├── LeaveList.js         # Leave history and management
│   └── LeaveComponents.css   # Form and list styles
├── App.js                    # Main application component
├── App.css                   # Application styles
├── index.js                  # Application entry point
└── index.css                 # Global styles
```

## Key Features Explained

### Authentication
- Simple authentication system with predefined user accounts
- Role-based access (Admin vs Employee)
- Persistent login state using localStorage

### Leave Management
- **Leave Types**: Annual, Sick, Personal, Maternity, Paternity, Emergency, Study Leave
- **Date Validation**: Prevents past dates and invalid date ranges
- **Duration Calculation**: Automatically calculates leave duration
- **Status Tracking**: Pending, Approved, Rejected statuses

### User Interface
- **Modern Design**: Clean, professional interface with gradients and cards
- **Responsive Layout**: Adapts to different screen sizes
- **Interactive Elements**: Hover effects, loading states, and feedback messages
- **Accessibility**: Proper form labels, semantic HTML, and keyboard navigation

### Data Management
- **Local State**: Uses React state for data management
- **Sample Data**: Includes sample leave applications for demonstration
- **Real-time Updates**: Immediate UI updates when status changes

## Customization

### Adding New Leave Types
Edit the `leaveTypes` array in `LeaveForm.js`:

```javascript
const leaveTypes = [
  'Annual Leave',
  'Sick Leave',
  // Add your custom leave types here
  'Custom Leave Type'
];
```

### Styling Customization
- **Colors**: Modify CSS custom properties in `index.css`
- **Layout**: Adjust grid and flexbox layouts in component CSS files
- **Responsive**: Update media queries for different breakpoints

### Adding New Users
Update the users object in `Login.js`:

```javascript
const users = {
  'newuser@company.com': { 
    name: 'New User', 
    role: 'employee', 
    email: 'newuser@company.com' 
  }
};
```

## Technologies Used

- **React 18**: Modern React with hooks and functional components
- **React Router**: Client-side routing for navigation
- **CSS3**: Modern CSS with flexbox, grid, and responsive design
- **HTML5**: Semantic HTML structure
- **JavaScript ES6+**: Modern JavaScript features

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- **Backend Integration**: Connect to a real API/database
- **Email Notifications**: Send notifications for status changes
- **Calendar Integration**: Visual calendar for leave planning
- **Document Upload**: Attach supporting documents to leave requests
- **Leave Balance**: Track and display available leave days
- **Advanced Reporting**: Generate leave reports and analytics

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is available for educational and personal use.

## Support

For questions or issues, please create an issue in the project repository or contact the development team.

---

**Happy Leave Management!** 🏖️
