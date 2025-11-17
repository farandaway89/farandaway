# CLAUDE.md - AI Assistant Guide

This document provides a comprehensive guide for AI assistants working with the Baskin Robbins 31 Kiosk System codebase.

## 📋 Project Overview

**Project Name**: Baskin Robbins 31 Kiosk System
**Type**: Full-stack web application (React + Node.js)
**Purpose**: Touch-optimized kiosk ordering system for Baskin Robbins
**Development Period**: 10 days (2025.05.29 - 2025.06.07)
**Team**: 5 members
**Status**: 100% complete

### Key Features
- 31 ice cream flavors with 5 size options
- 8 cake varieties, 6 beverages, 12 toppings
- 3-step order flow: Menu → Cart → Checkout
- Real-time cart management
- Multiple payment methods
- Touch-optimized UI with brand pink theme

## 🏗 Codebase Structure

```
farandaway/
├── frontend/                     # React 18 frontend application
│   ├── public/
│   │   └── index.html           # HTML template
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── Header.js        # Navigation header with order steps
│   │   │   ├── Header.css
│   │   │   ├── Menu.js          # Menu listing with filtering/search
│   │   │   ├── Menu.css
│   │   │   ├── MenuItem.js      # Individual menu item card
│   │   │   ├── MenuItem.css
│   │   │   ├── Cart.js          # Shopping cart with quantity controls
│   │   │   ├── Cart.css
│   │   │   ├── Checkout.js      # Payment and order confirmation
│   │   │   ├── Checkout.css
│   │   │   ├── OrderComplete.js # Order completion screen
│   │   │   └── OrderComplete.css
│   │   ├── context/
│   │   │   └── CartContext.js   # Global state management (Context API)
│   │   ├── App.js               # Root component with routing
│   │   ├── App.css
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Global styles
│   └── package.json
│
├── backend/                      # Node.js/Express backend
│   ├── data/
│   │   └── menu.json            # Menu database (57 items)
│   ├── server.js                # Express API server
│   └── package.json
│
├── README.md                     # User-facing documentation (Korean)
└── CLAUDE.md                     # This file (AI assistant guide)
```

## 🛠 Technology Stack

### Frontend
- **React 18.2.0** - UI framework with Hooks
- **React Router v6.11.0** - Client-side routing (SPA)
- **Context API** - Global state management
- **Axios 1.4.0** - HTTP client for API calls
- **React Scripts 5.0.1** - Create React App build tooling
- **CSS3** - Styling with Grid, Flexbox, animations

### Backend
- **Node.js** - JavaScript runtime
- **Express 4.18.2** - REST API framework
- **CORS 2.8.5** - Cross-origin resource sharing
- **Body-Parser 1.20.2** - Request body parsing
- **JSON file** - Simple data storage (no database)

### Development Tools
- **nodemon** - Backend hot reloading (dev only)
- **npm** - Package management
- **git** - Version control

## 🏛 Architecture & Design Patterns

### Frontend Architecture

#### Component Hierarchy
```
App (Router + CartProvider)
├── Header (Navigation, Order Steps)
└── Routes
    ├── Menu (Category Filter, Search, Menu Grid)
    │   └── MenuItem (Individual Item Cards)
    ├── Cart (Cart Items List, Quantity Controls)
    ├── Checkout (Payment Method Selection)
    └── OrderComplete (Success Screen, Order Number)
```

#### State Management Pattern
- **Context API** for global state (CartContext)
- **Local State** with useState for component-specific state
- **Side Effects** with useEffect for data fetching
- **Custom Hook** (useCart) for accessing cart context

#### Key Design Patterns
1. **Provider Pattern**: CartProvider wraps entire app
2. **Component Composition**: Reusable MenuItem for all product types
3. **Controlled Components**: Form inputs controlled by React state
4. **Conditional Rendering**: Loading states, error handling, empty states
5. **Immutable State Updates**: Using spread operators and array methods

### Backend Architecture

#### REST API Structure
- **Middleware Chain**: CORS → Body Parser → Logging → Routes → Error Handler
- **Route Handlers**: Express router with async/await
- **Error Handling**: Centralized error middleware
- **Request Logging**: Custom middleware for debugging

#### API Response Format
```javascript
{
  "success": true,           // Boolean status
  "message": "...",          // Human-readable message (optional)
  "data": {...},             // Response payload
  "error": "...",            // Error message (on failure)
  "count": 10                // Item count (for search/list endpoints)
}
```

## 📡 API Reference

### Base URL
- Development: `http://localhost:5000`
- Frontend proxy configured in `frontend/package.json`

### Endpoints

#### Menu Endpoints
```
GET /api/menu
  Returns: All menu items grouped by category
  Response: { success, data: { iceCreams[], cakes[], drinks[], toppings[] } }

GET /api/menu/:category
  Params: category (iceCreams|cakes|drinks|toppings)
  Returns: Items for specific category
  Response: { success, data: [...] }

GET /api/search?q=<query>
  Query: q (search term)
  Returns: Items matching name or description
  Response: { success, data: [...], count }
```

#### Order Endpoints
```
POST /api/orders
  Body: {
    items: [{ id, name, price, quantity, ... }],
    totalAmount: number,
    customerInfo: { paymentMethod: string }
  }
  Returns: { success, message, data: { orderId, status, orderTime, ... } }

GET /api/orders/:orderId
  Params: orderId
  Returns: Order details (placeholder, not fully implemented)
```

#### System Endpoints
```
GET /api/health
  Returns: Server status and timestamp
```

## 🎨 Styling Conventions

### Color Palette
```css
/* Primary Colors */
--primary-pink: #FF1493;        /* Deep pink (buttons, headers) */
--secondary-pink: #FF69B4;      /* Hot pink (accents) */

/* Background Colors */
--background-light: #FFF0F7;    /* Light pink background */
--background-lighter: #FFE5F0;  /* Lighter pink background */
--white: #FFFFFF;               /* Cards, containers */

/* Text Colors */
--text-dark: #333333;           /* Primary text */
--text-gray: #666666;           /* Secondary text */
--text-light: #999999;          /* Tertiary text */

/* Status Colors */
--success-green: #4CAF50;       /* Success messages */
--error-red: #F44336;           /* Error messages */
```

### Typography
- **Font Family**: System font stack (Arial, Helvetica, sans-serif)
- **Headings**: 24px-32px, bold weight
- **Body**: 14px-18px, regular weight
- **Buttons**: 16px-20px, bold weight

### Touch Optimization
- **Minimum Touch Target**: 44px × 44px (iOS guidelines)
- **Button Padding**: 12px-20px
- **Spacing**: 12px-20px between interactive elements
- **Border Radius**: 8px-12px for modern feel

### Layout Patterns
- **CSS Grid**: Menu item grids (responsive columns)
- **Flexbox**: Component internal layout
- **Media Queries**: Mobile-first responsive design

## 🔄 State Management

### CartContext Structure
Located at: `frontend/src/context/CartContext.js`

#### State Variables
```javascript
cart: Array<CartItem>        // Array of items in cart
orderStep: number            // Current step (1: Menu, 2: Cart, 3: Complete)
```

#### Cart Item Structure
```javascript
{
  id: string,                // Unique item ID (e.g., "ic001")
  name: string,              // Product name
  category: string,          // "iceCream"|"cake"|"drink"|"topping"
  image: string,             // Emoji representation
  price: number,             // Price for selected size/item
  selectedSize: string,      // Size option (for ice cream) or "default"
  quantity: number           // Quantity in cart
}
```

#### Available Methods
```javascript
addToCart(item)              // Add item or increment if exists
removeFromCart(itemId, size) // Remove item completely
updateQuantity(id, size, qty)// Update quantity or remove if <= 0
clearCart()                  // Empty entire cart
resetOrder()                 // Clear cart and reset to step 1
getTotalAmount()             // Calculate total price
getTotalItems()              // Count total items
```

### State Update Rules
1. **Always use immutable updates** (spread operators, map, filter)
2. **Cart items are unique by**: `id + selectedSize` combination
3. **Quantity must be >= 1** (0 triggers removal)
4. **Price calculation**: `item.price * item.quantity` per item

## 🧩 Component Guidelines

### Component Structure Pattern
```javascript
// 1. Imports
import React, { useState, useEffect } from 'react';
import './ComponentName.css';

// 2. Component Definition
const ComponentName = ({ prop1, prop2 }) => {
  // 3. State Declarations
  const [state, setState] = useState(initialValue);

  // 4. Effects
  useEffect(() => {
    // Side effects
  }, [dependencies]);

  // 5. Event Handlers
  const handleEvent = () => {
    // Handler logic
  };

  // 6. Helper Functions
  const helperFunction = () => {
    // Helper logic
  };

  // 7. Render Logic
  return (
    <div className="component-name">
      {/* JSX */}
    </div>
  );
};

// 8. Export
export default ComponentName;
```

### Key Components

#### Menu Component (`Menu.js`)
- **Responsibilities**: Display menu items, category filtering, search
- **State**: menuData, selectedCategory, searchQuery, loading, error
- **API Calls**: GET /api/menu on mount
- **Child Components**: MenuItem (one per menu item)

#### MenuItem Component (`MenuItem.js`)
- **Responsibilities**: Display single item, size selection, add to cart
- **Props**: item (menu item object)
- **Context**: Uses useCart() hook
- **Special Logic**: Ice cream has size selector, others add directly

#### Cart Component (`Cart.js`)
- **Responsibilities**: Display cart items, quantity controls, checkout navigation
- **Context**: Uses useCart() hook
- **Features**: Increment/decrement, remove items, total calculation

#### Checkout Component (`Checkout.js`)
- **Responsibilities**: Payment method selection, order submission
- **API Calls**: POST /api/orders
- **Navigation**: Redirects to /complete on success

#### OrderComplete Component (`OrderComplete.js`)
- **Responsibilities**: Show order number, success message, new order button
- **State**: Receives order data via router location state
- **Context**: Uses resetOrder() to start new order

## 🔧 Development Workflows

### Starting Development

#### First-time Setup
```bash
# 1. Clone and navigate
git clone <repository-url>
cd farandaway

# 2. Install backend dependencies
cd backend
npm install

# 3. Install frontend dependencies
cd ../frontend
npm install
```

#### Running Development Servers
```bash
# Terminal 1: Start backend (port 5000)
cd backend
npm start
# or for hot reloading:
npm run dev

# Terminal 2: Start frontend (port 3000)
cd frontend
npm start
```

### Making Changes

#### Adding a New Component
1. Create `ComponentName.js` in `frontend/src/components/`
2. Create `ComponentName.css` in same directory
3. Follow component structure pattern (see above)
4. Import and use in parent component
5. Test functionality

#### Modifying Menu Data
1. Edit `backend/data/menu.json`
2. Follow existing data structure
3. Backend auto-reloads in dev mode (with nodemon)
4. Frontend fetches data on mount

#### Adding API Endpoints
1. Add route handler in `backend/server.js`
2. Follow RESTful conventions
3. Use consistent response format
4. Add error handling
5. Test with frontend or Postman

#### Styling Changes
1. Edit component-specific CSS file
2. Use existing CSS variables
3. Maintain touch target sizes (44px minimum)
4. Test on mobile viewport
5. Keep brand pink theme consistent

### Git Workflow
```bash
# Check status
git status

# Create feature branch
git checkout -b feature/your-feature-name

# Stage changes
git add .

# Commit with descriptive message
git commit -m "feat: Add description of changes"

# Push to remote
git push -u origin feature/your-feature-name
```

### Commit Message Conventions
- `feat:` New feature
- `fix:` Bug fix
- `refactor:` Code restructuring
- `style:` CSS/formatting changes
- `docs:` Documentation updates
- `test:` Adding tests
- `chore:` Maintenance tasks

## 🎯 Key Conventions

### Naming Conventions

#### Files
- **Components**: PascalCase (`MenuItem.js`, `OrderComplete.js`)
- **CSS**: Matches component (`MenuItem.css`)
- **Utilities**: camelCase (`cartUtils.js`)

#### Variables
- **Constants**: UPPER_SNAKE_CASE (`const API_BASE_URL`)
- **Functions**: camelCase (`getTotalAmount`, `handleAddToCart`)
- **Components**: PascalCase (`const MenuItem = () => {}`)
- **CSS Classes**: kebab-case (`menu-item`, `category-button`)

#### React Specific
- **Props**: camelCase (`selectedSize`, `onClick`)
- **Event Handlers**: `handle` prefix (`handleClick`, `handleSubmit`)
- **Boolean Props**: `is/has` prefix (`isLoading`, `hasError`)

### Code Style

#### JavaScript
```javascript
// Prefer const, use let only when reassigning
const items = [];
let count = 0;

// Destructuring
const { name, price } = item;
const [first, second] = array;

// Arrow functions for callbacks
items.map(item => item.name);

// Template literals
const message = `Total: ${total}원`;

// Async/await over .then()
const data = await fetchData();
```

#### React
```javascript
// Destructure props
const MenuItem = ({ item, onAdd }) => { ... };

// Early returns for loading/error states
if (loading) return <Loading />;
if (error) return <Error />;

// Conditional rendering with ternary or &&
{isVisible && <Component />}
{condition ? <A /> : <B />}

// Key prop for lists
{items.map(item => <Item key={item.id} />)}
```

#### CSS
```css
/* Component-scoped classes */
.menu-container { }
.menu-header { }
.menu-item { }

/* BEM-like naming for variants */
.button { }
.button--primary { }
.button--disabled { }

/* Mobile-first media queries */
.grid {
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

### Error Handling

#### Frontend
```javascript
try {
  const response = await axios.get('/api/menu');
  setData(response.data.data);
  setError(null);
} catch (err) {
  setError('데이터를 불러오는데 실패했습니다.');
  console.error('Error:', err);
} finally {
  setLoading(false);
}
```

#### Backend
```javascript
app.get('/api/endpoint', (req, res) => {
  try {
    // Validation
    if (!requiredParam) {
      return res.status(400).json({
        success: false,
        message: 'Validation error message'
      });
    }

    // Success response
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error message',
      error: error.message
    });
  }
});
```

## 📝 Data Structures Reference

### Menu Item (in menu.json)
```javascript
{
  "id": "ic001",              // Unique ID (ic=iceCream, ck=cake, dr=drink, tp=topping)
  "name": "Product Name",     // Display name
  "category": "iceCream",     // Category type
  "description": "설명",       // Korean description
  "image": "🍓",              // Emoji icon
  "prices": {                 // Price object (ice cream only)
    "single": 3500,
    "double": 5500,
    "pint": 8900,
    "quarter": 16900,
    "halfGallon": 32900
  },
  "price": 15000             // Single price (cakes, drinks, toppings)
}
```

### Categories in menu.json
- `iceCreams`: 31 items with 5 size options each
- `cakes`: 8 items with single price
- `drinks`: 6 items with single price
- `toppings`: 12 items with single price

### Order Request Body
```javascript
{
  "items": [
    {
      "id": "ic001",
      "name": "Very Berry Strawberry",
      "category": "iceCream",
      "image": "🍓",
      "price": 3500,
      "selectedSize": "single",
      "quantity": 2
    }
  ],
  "totalAmount": 7000,
  "customerInfo": {
    "paymentMethod": "card"  // "card"|"cash"|"mobile"
  }
}
```

### Order Response
```javascript
{
  "success": true,
  "message": "Order placed successfully",
  "data": {
    "orderId": "BR1701234567890",  // BR prefix + timestamp
    "items": [...],
    "totalAmount": 7000,
    "customerInfo": { ... },
    "status": "confirmed",
    "orderTime": "2025-01-15T12:34:56.789Z"
  }
}
```

## 🧪 Testing & Debugging

### Manual Testing Checklist

#### Menu Flow
- [ ] All 57 menu items display correctly
- [ ] Category filter switches between categories
- [ ] Search filters items by name/description
- [ ] Ice cream size selector appears and works
- [ ] Add to cart shows feedback

#### Cart Flow
- [ ] Items appear in cart after adding
- [ ] Quantity increment/decrement works
- [ ] Remove button deletes items
- [ ] Total amount calculates correctly
- [ ] Empty cart shows appropriate message

#### Checkout Flow
- [ ] Payment method selection works
- [ ] Order submission succeeds
- [ ] Order number displays on completion
- [ ] New order button resets state

### Common Issues & Solutions

#### Issue: Frontend can't connect to backend
```bash
# Check backend is running on port 5000
curl http://localhost:5000/api/health

# Check proxy in frontend/package.json
"proxy": "http://localhost:5000"

# Restart both servers
```

#### Issue: Menu items not loading
```bash
# Check menu.json syntax
cd backend/data
cat menu.json | json_pp  # Pretty print and validate

# Check backend logs
# Should see: "Menu items loaded: 57 items"
```

#### Issue: State not updating
```javascript
// Ensure immutable updates
// ❌ Wrong
cart.push(item);
setCart(cart);

// ✅ Correct
setCart([...cart, item]);
```

### Browser DevTools
- **React DevTools**: Inspect component state and props
- **Network Tab**: Check API calls and responses
- **Console**: View error messages and logs

## 🚀 Deployment Considerations

### Production Build
```bash
# Build frontend
cd frontend
npm run build
# Creates optimized build/ directory

# Backend preparation
cd backend
# No build step needed, runs directly with Node
```

### Environment Variables
Currently hardcoded, but should use:
- Frontend: `.env` with `REACT_APP_API_URL`
- Backend: `process.env.PORT`, `process.env.NODE_ENV`

### Production Checklist
- [ ] Remove console.logs from production code
- [ ] Add real database (MongoDB/PostgreSQL)
- [ ] Implement authentication for admin features
- [ ] Add HTTPS/SSL certificates
- [ ] Set up error logging service
- [ ] Configure CORS for production domain
- [ ] Optimize images and assets
- [ ] Add loading and error boundaries
- [ ] Implement proper order persistence
- [ ] Add payment gateway integration

## 📚 Important Files Quick Reference

### Must-Read Files
1. `frontend/src/context/CartContext.js` - Global state management
2. `frontend/src/App.js` - Routing and app structure
3. `backend/server.js` - All API endpoints
4. `backend/data/menu.json` - Menu database

### Configuration Files
- `frontend/package.json` - Frontend dependencies and scripts
- `backend/package.json` - Backend dependencies and scripts
- `frontend/public/index.html` - HTML template

### Entry Points
- `frontend/src/index.js` - React application entry
- `backend/server.js` - Express server entry

## 🤖 AI Assistant Guidelines

### When Asked to Make Changes

1. **Understand the scope**: Read relevant files before modifying
2. **Maintain consistency**: Follow existing patterns and conventions
3. **Test thoroughly**: Consider edge cases and error states
4. **Update related files**: If changing API, update both frontend and backend
5. **Preserve styling**: Keep brand colors and touch optimization
6. **Consider state**: Think about where state should live (local vs context)

### When Adding Features

1. **Check existing patterns**: See how similar features are implemented
2. **Plan component structure**: Decide if new component is needed
3. **Consider data flow**: How will data move between components?
4. **API design**: Does this need a new endpoint?
5. **Error handling**: Add appropriate try-catch and user feedback
6. **Responsive design**: Ensure mobile compatibility

### When Debugging

1. **Read error messages**: Check browser console and terminal output
2. **Check recent changes**: What was modified last?
3. **Verify API calls**: Are requests reaching the backend?
4. **Inspect state**: Use React DevTools to check component state
5. **Test incrementally**: Isolate the issue to specific component/function

### Common User Requests

#### "Add a new menu item"
1. Edit `backend/data/menu.json`
2. Add item to appropriate category array
3. Follow existing ID pattern (ic/ck/dr/tp + number)
4. Frontend will automatically display it

#### "Change the color scheme"
1. Edit CSS files (primarily component CSS files)
2. Update color variables if defined
3. Test contrast for accessibility
4. Ensure buttons remain visible

#### "Add a new feature"
1. Determine if it needs backend support
2. Create/modify components as needed
3. Update Context if state management needed
4. Add new routes if navigation required
5. Test complete user flow

#### "Fix a bug"
1. Reproduce the issue
2. Check browser console and backend logs
3. Identify the problematic component/function
4. Apply fix following existing patterns
5. Test to ensure fix works and nothing breaks

## 📞 Additional Resources

### Documentation
- React: https://react.dev/
- React Router: https://reactrouter.com/
- Express: https://expressjs.com/
- Axios: https://axios-http.com/

### Project Information
- Language: Primarily Korean (UI text, comments)
- Completion: 100% (v1.0)
- Current Branch: `claude/claude-md-mi2rv8p7ez9us9eu-01RkfduAiqRoGnjEt6CKbtdt`
- Last Commit: `c56530e feat: Implement complete Baskin Robbins 31 kiosk system`

---

**Last Updated**: 2025-11-17
**Version**: 1.0
**Maintained For**: AI Assistant Integration
