import a1App from '../assignments/assignment1/Assignment1App.jsx?raw';
import a1Css from '../assignments/assignment1/portfolio.css?raw';
import a1Navbar from '../assignments/assignment1/components/Navbar.jsx?raw';
import a1Header from '../assignments/assignment1/components/PortfolioHeader.jsx?raw';
import a1About from '../assignments/assignment1/components/AboutMe.jsx?raw';
import a1Education from '../assignments/assignment1/components/Education.jsx?raw';
import a1Skills from '../assignments/assignment1/components/Skills.jsx?raw';
import a1Contact from '../assignments/assignment1/components/ContactInfo.jsx?raw';
import a1Footer from '../assignments/assignment1/components/PortfolioFooter.jsx?raw';

import a2App from '../assignments/assignment2/Assignment2App.jsx?raw';
import a2Header from '../assignments/assignment2/components/PortalHeader.jsx?raw';
import a2List from '../assignments/assignment2/components/StudentList.jsx?raw';
import a2Card from '../assignments/assignment2/components/StudentCard.jsx?raw';
import a2Footer from '../assignments/assignment2/components/PortalFooter.jsx?raw';

import a3App from '../assignments/assignment3/Assignment3App.jsx?raw';
import a4App from '../assignments/assignment4/Assignment4App.jsx?raw';
import a5App from '../assignments/assignment5/Assignment5App.jsx?raw';
import a5Context from '../assignments/assignment5/CartContext.jsx?raw';
import a6App from '../assignments/assignment6/Assignment6App.jsx?raw';
import a7App from '../assignments/assignment7/Assignment7App.jsx?raw';
import a8App from '../assignments/assignment8/Assignment8App.jsx?raw';

export interface AssignmentFile {
  path: string;
  content: string;
}

export interface AssignmentMeta {
  id: number;
  slug: string;
  folderName: string;
  title: string;
  shortTitle: string;
  topic: string;
  summary: string;
  requirements: string[];
  extraDependencies: Record<string, string>;
  usesTailwind: boolean;
  entryImportName: string;
  files: AssignmentFile[];
  imageAssets: string[];
}

export const ASSIGNMENTS: AssignmentMeta[] = [
  {
    id: 1,
    slug: 'assignment-1',
    folderName: 'Assignment_1_Personal_Portfolio',
    title: 'Assignment 1: React Environment Setup and Personal Portfolio',
    shortTitle: 'Personal Portfolio',
    topic: 'JSX · Reusable Components · External CSS',
    summary:
      'Responsive personal portfolio webpage built strictly with JSX components and external CSS.',
    requirements: [
      'Header, Footer, and Responsive Navigation Bar',
      'About Me, Education, Skills, and Contact Information sections',
      'Minimum 6 reusable JSX components (8 components included)',
      'External CSS stylesheet (portfolio.css)',
    ],
    extraDependencies: {},
    usesTailwind: false,
    entryImportName: 'Assignment1App',
    imageAssets: ['/src/assets/images/portfolio_avatar_1796483365553.jpg'],
    files: [
      { path: 'src/App.jsx', content: a1App },
      { path: 'src/portfolio.css', content: a1Css },
      { path: 'src/components/Navbar.jsx', content: a1Navbar },
      { path: 'src/components/PortfolioHeader.jsx', content: a1Header },
      { path: 'src/components/AboutMe.jsx', content: a1About },
      { path: 'src/components/Education.jsx', content: a1Education },
      { path: 'src/components/Skills.jsx', content: a1Skills },
      { path: 'src/components/ContactInfo.jsx', content: a1Contact },
      { path: 'src/components/PortfolioFooter.jsx', content: a1Footer },
    ],
  },
  {
    id: 2,
    slug: 'assignment-2',
    folderName: 'Assignment_2_Student_Portal',
    title: 'Assignment 2: Student Information Management using Props',
    shortTitle: 'Student Portal',
    topic: 'Props · Component Reusability · Sorting',
    summary:
      'Student information portal passing all student records and callbacks through React props with CGPA sorting.',
    requirements: [
      'Modular App, Header, StudentList, StudentCard, and Footer components',
      'Displays Name, Roll Number, Department, Semester, CGPA, and Photo',
      'All data passed strictly via Props',
      'Sort students by CGPA (High to Low / Low to High) and filter by department',
    ],
    extraDependencies: { 'lucide-react': '^0.546.0' },
    usesTailwind: true,
    entryImportName: 'Assignment2App',
    imageAssets: [
      '/src/assets/images/student_portrait_1_1796483365810.jpg',
      '/src/assets/images/student_portrait_2_1796483366392.jpg',
      '/src/assets/images/student_portrait_3_1796483366544.jpg',
      '/src/assets/images/student_portrait_4_1796483366364.jpg',
      '/src/assets/images/student_portrait_5_1796483366916.jpg',
    ],
    files: [
      { path: 'src/App.jsx', content: a2App },
      { path: 'src/components/PortalHeader.jsx', content: a2Header },
      { path: 'src/components/StudentList.jsx', content: a2List },
      { path: 'src/components/StudentCard.jsx', content: a2Card },
      { path: 'src/components/PortalFooter.jsx', content: a2Footer },
    ],
  },
  {
    id: 3,
    slug: 'assignment-3',
    folderName: 'Assignment_3_Employee_Directory',
    title: 'Assignment 3: Employee Directory using State and Events',
    shortTitle: 'Employee Directory',
    topic: 'useState · Event Handling · Conditional Rendering',
    summary:
      'Farm employee management directory with add, edit, delete, search, department filter, and live employee counts.',
    requirements: [
      'Maintains Name, Employee ID, Department, Gender, Phone, Local & Permanent Address',
      'Add, Edit, and Delete employee records',
      'Live search across fields and department filter buttons',
      'Total and filtered employee count display',
    ],
    extraDependencies: { 'lucide-react': '^0.546.0' },
    usesTailwind: true,
    entryImportName: 'Assignment3App',
    imageAssets: [],
    files: [{ path: 'src/App.jsx', content: a3App }],
  },
  {
    id: 4,
    slug: 'assignment-4',
    folderName: 'Assignment_4_Weather_Dashboard',
    title: 'Assignment 4: Weather Dashboard using API',
    shortTitle: 'Weather Dashboard',
    topic: 'Fetch API · Async/Await · useEffect',
    summary:
      'Live weather dashboard supporting OpenWeatherMap API (or zero-key live fallback), city search, loading spinner, and error handling.',
    requirements: [
      'Displays Temperature, Humidity, Wind Speed, Weather Icon, Sunrise & Sunset',
      'Supports OpenWeatherMap API via VITE_OPENWEATHER_API_KEY + live weather lookup',
      'Search by City with quick city presets',
      'Loading spinner and explicit error handling with retry',
    ],
    extraDependencies: { 'lucide-react': '^0.546.0' },
    usesTailwind: true,
    entryImportName: 'Assignment4App',
    imageAssets: [],
    files: [{ path: 'src/App.jsx', content: a4App }],
  },
  {
    id: 5,
    slug: 'assignment-5',
    folderName: 'Assignment_5_Shopping_Cart',
    title: 'Assignment 5: Online Shopping Cart',
    shortTitle: 'Shopping Cart',
    topic: 'useReducer · Context API · State Management',
    summary:
      'Full e-commerce cart powered by Context API and useReducer with quantity updates, percentage coupon codes, and 18% GST calculation.',
    requirements: [
      'Product catalog with category filter and Add to Cart',
      'Remove Item and live Quantity Update controls',
      'Percentage Coupon Code engine (SAVE10, SAVE20, STUDENT15)',
      '18% GST calculation and Grand Total breakdown',
    ],
    extraDependencies: { 'lucide-react': '^0.546.0' },
    usesTailwind: true,
    entryImportName: 'Assignment5App',
    imageAssets: [],
    files: [
      { path: 'src/App.jsx', content: a5App },
      { path: 'src/CartContext.jsx', content: a5Context },
    ],
  },
  {
    id: 6,
    slug: 'assignment-6',
    folderName: 'Assignment_6_Task_Manager_Routing',
    title: 'Assignment 6: Task Manager with Routing',
    shortTitle: 'Task Manager',
    topic: 'React Router · Nested & Dynamic Routes',
    summary:
      'Single-page Task Manager with Dashboard, Tasks, Add Task, dynamic Task Details (/tasks/:id), Completed Tasks, and ProtectedRoute.',
    requirements: [
      'Task fields: Description, Priority, Category, Due Date, Status',
      'Pages: Dashboard, Tasks, Add Task, Task Details (:id), Completed Tasks',
      'URL Parameters via useParams() and nested Outlet navigation',
      'Basic ProtectedRoute guard toggle',
    ],
    extraDependencies: {
      'lucide-react': '^0.546.0',
      'react-router-dom': '^7.5.0',
    },
    usesTailwind: true,
    entryImportName: 'Assignment6App',
    imageAssets: [],
    files: [{ path: 'src/App.jsx', content: a6App }],
  },
  {
    id: 7,
    slug: 'assignment-7',
    folderName: 'Assignment_7_Authentication_System',
    title: 'Assignment 7: Authentication System',
    shortTitle: 'Auth + Task Portal',
    topic: 'Local Storage · Route Protection · JWT Simulation',
    summary:
      'Authentication layer integrated with Assignment 6 Task Manager featuring login validation, password strength meter, Remember User, and JWT simulation.',
    requirements: [
      'Login, Logout, and Protected Dashboard + Task routes',
      'Remember User persisted in localStorage vs sessionStorage',
      'Base64URL JWT token simulation with live Header & Payload inspector',
      'Required Username & Password validation + Password Strength indicator',
    ],
    extraDependencies: {
      'lucide-react': '^0.546.0',
      'react-router-dom': '^7.5.0',
    },
    usesTailwind: true,
    entryImportName: 'Assignment7App',
    imageAssets: [],
    files: [{ path: 'src/App.jsx', content: a7App }],
  },
  {
    id: 8,
    slug: 'assignment-8',
    folderName: 'Assignment_8_Expense_Tracker',
    title: 'Assignment 8: Expense Tracker',
    shortTitle: 'Expense Tracker',
    topic: 'Controlled Forms · Recharts · localStorage',
    summary:
      'Responsive Expense & Income Tracker with monthly summary, category filtering, Pie/Bar/Line charts, CSV export, and localStorage persistence.',
    requirements: [
      'Add & Delete Income and Expense transactions',
      'Monthly Summary, Search, and Category Filter',
      'Pie Chart (Expenses by Category), Bar Chart (Income vs Expense), Line Chart (Per-Day Trend)',
      'Export CSV and persist records in localStorage',
    ],
    extraDependencies: {
      'lucide-react': '^0.546.0',
      recharts: '^2.15.0',
    },
    usesTailwind: true,
    entryImportName: 'Assignment8App',
    imageAssets: [],
    files: [{ path: 'src/App.jsx', content: a8App }],
  },
];
