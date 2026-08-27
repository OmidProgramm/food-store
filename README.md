# 🍔 Food Store — React & Vite

A modern, responsive **online food store web application** built with **React** and **Vite**.

The application provides a clean and responsive interface for browsing food products by category or viewing the complete product collection in one place. Styling is handled with **Tailwind CSS**, while navigation between pages is managed using **React Router DOM**.

> 🎯 **Project Type:** Frontend Practice Project
> ⚛️ **Framework:** React
> ⚡ **Build Tool:** Vite
> 🎨 **Styling:** Tailwind CSS

---

## 🌐 Live Demo

The project is deployed on **GitHub Pages** and is available online:

👉 **[🚀 View Live Demo](https://omidprogramm.github.io/food-store/)**

---

## ✨ Features

* ⚛️ Built with **React**
* ⚡ Powered by **Vite**
* 🎨 Styled with **Tailwind CSS**
* 📱 Fully responsive design
* 💻 Optimized for desktop, tablet, and mobile
* 🧭 Multi-page navigation with **React Router DOM**
* 🛍️ Browse products by category
* 📦 View all available products
* 🔎 Category-based product filtering
* 💾 Uses static local data
* 🌐 No external API or backend required
* 🧩 Reusable React components

---

## 🗂️ Product Categories

The application currently includes the following product categories:

| Category              | Description                          |
| --------------------- | ------------------------------------ |
| 🍎 **Fruits**         | Browse available fruit products      |
| 🥛 **Dairy**          | Browse dairy and milk-based products |
| 🥩 **Meat & Seafood** | Browse meat and seafood products     |
| 🛒 **All Products**   | View all available products          |

Selecting a category displays only the products belonging to that category.

---

## 📄 Pages

### 🏠 Home

The main landing page of the application.

It introduces the store and provides access to the available product categories.

### 🍎 Fruits

Displays products belonging to the **Fruits** category.

### 🥛 Dairy

Displays products belonging to the **Dairy** category.

### 🥩 Meat & Seafood

Displays products belonging to the **Meat & Seafood** category.

### 🛒 All Products

Displays all available products together in a single view.

---

## 🧭 Navigation & Filtering

The application uses **React Router DOM** to handle client-side navigation between pages.

Users can navigate between different product categories and view filtered products without requiring a traditional page reload.

```text
Home
 ├── Fruits
 ├── Dairy
 ├── Meat & Seafood
 └── All Products
```

---

## 🛠️ Technologies Used

| Technology              | Purpose                              |
| ----------------------- | ------------------------------------ |
| ⚛️ **React**            | Building the user interface          |
| ⚡ **Vite**              | Development server and build tooling |
| 🎨 **Tailwind CSS**     | Responsive UI styling                |
| 🧭 **React Router DOM** | Client-side routing                  |
| 📦 **JavaScript**       | Application logic                    |
| 📄 **Static Data**      | Product information                  |

---

## 📱 Responsive Design

The application is designed to provide a consistent user experience across different screen sizes.

### Supported Devices

* 📱 Mobile phones
* 📲 Tablets
* 💻 Laptops
* 🖥️ Desktop screens

Tailwind CSS responsive utilities are used to adapt the layout and components to different viewport sizes.

---

## 📊 Data Management

This project currently uses **static product data** stored within the application.

No external API or backend server is required to run the project.

```text
Static Product Data
        │
        ▼
   React Components
        │
        ▼
 Category Filtering
        │
        ▼
    Product UI
```

This approach keeps the project simple and makes it suitable for practicing React fundamentals.

---

# 🚀 Getting Started

Follow the steps below to run the project locally.

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/omidprogramm/food-store.git
```

Then navigate to the project directory:

```bash
cd food-store
```

---

## 2️⃣ Install Dependencies

Run:

```bash
npm install
```

This installs all required project dependencies.

---

## 3️⃣ Start the Development Server

Run:

```bash
npm run dev
```

Vite will start the local development server.

Open the local URL provided by Vite in your browser.

---

## 🏗️ Build for Production

To create a production-ready build:

```bash
npm run build
```

The optimized production files will be generated in the project's build directory.

You can also preview the production build locally with:

```bash
npm run preview
```

---

## 📂 Project Structure

A typical structure for the project looks like this:

```text
food-store/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── Fruits/
│   │   ├── Dairy/
│   │   ├── MeatSeafood/
│   │   └── AllProducts/
│   │
│   ├── data/
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

> ℹ️ The exact structure may vary depending on the current implementation of the project.

---

## 🎯 Learning Objectives

This project was developed as a practical exercise to strengthen fundamental frontend development skills.

### Key Concepts Practiced

* ⚛️ React component architecture
* 🧩 Reusable components
* 🧭 Routing with React Router DOM
* 🎨 Tailwind CSS
* 📱 Responsive web design
* 🔄 Rendering dynamic product lists
* 🔎 Category-based filtering
* 📦 Managing static application data
* ⚡ Working with Vite
* 🏗️ Structuring a React application

---

## 🔮 Future Improvements

The current project can be extended with additional features, such as:

* 🛒 Shopping cart functionality
* ❤️ Wishlist
* 🔍 Product search
* 💳 Checkout page
* 👤 User authentication
* 📦 Product details page
* ⭐ Product ratings and reviews
* 🔗 Backend/API integration
* 🗄️ Database integration
* 💰 Price sorting and filtering
* 🔢 Quantity management
* 📱 Improved mobile navigation
* 🌙 Dark mode
* 💾 Persistent cart using Local Storage

---

## 🚧 Current Limitations

This project is currently focused on frontend development and UI practice.

Therefore:

* 📡 No external API is connected
* 🗄️ No backend or database is included
* 🔐 No authentication system is implemented
* 💳 No real payment system is implemented
* 📦 Product data is static

These limitations can be addressed in future versions.

---

## 🌟 Project Preview

The application provides a simple shopping experience where users can:

```text
Visit Store
    │
    ▼
Browse Categories
    │
    ├── 🍎 Fruits
    ├── 🥛 Dairy
    ├── 🥩 Meat & Seafood
    └── 🛒 All Products
            │
            ▼
      Browse Products
```

---

## 🤝 Contributing

Contributions and suggestions are welcome.

If you would like to improve the project:

1. 🍴 Fork the repository
2. 🌿 Create a new branch
3. 🛠️ Make your changes
4. 🧪 Test the application
5. 📤 Submit a Pull Request

---

## 📄 License

This project is created for **educational and practice purposes**.

If you intend to use or distribute the project, consider adding an appropriate open-source license to the repository.

---

## 👨‍💻 Author

Developed as a practical **React frontend project** to practice modern UI development, responsive design, routing, and component-based architecture.

---

## ⭐ Show Your Support

If you find this project useful or interesting, consider giving the repository a ⭐ **Star** on GitHub.

### 🚀 Happy Coding!
