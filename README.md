# Next.js Tailwind Variant Patterns

> A clean, type-safe approach to managing Tailwind CSS component variants in Next.js applications

## 📚 What You'll Learn

This repository demonstrates the **Variant Map Pattern** - a professional approach to building reusable, type-safe React components with Tailwind CSS. Say goodbye to messy ternary operators and hello to maintainable component libraries.

## 🚀 Quick Start

### Option 1: Clone This Repository

```bash
# Clone the repository
git clone https://github.com/Mayoyo25/nextjs-tailwind-variant-patterns.git nextjs-tailwind-variant-starter

# Navigate to the project
cd nextjs-tailwind-variant-patterns

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Option 2: Start From Scratch

```bash
# Create a new Next.js project
npx create-next-app@latest my-variant-patterns

# Choose "Yes, use recommended defaults" when prompted
# This automatically includes:
# - TypeScript ✅
# - Tailwind CSS ✅
# - ESLint ✅
# - App Router ✅

# Navigate to your project
cd my-variant-patterns

# Install clsx for smart class merging
npm install clsx

# Start building!
npm run dev
```

## 🎯 Key Files to Study

### 1. **`components/ui/Button.tsx`** - The Solution ✅

This is the **clean, production-ready** Button component using the Variant Map Pattern:

- ✅ Type-safe variants and sizes
- ✅ No messy ternary operators
- ✅ Easy to maintain and extend
- ✅ Used by all pages in the app

**Key concepts demonstrated:**

- Variant Maps (`variantStyles`, `sizeStyles`)
- `clsx` for intelligent class merging
- TypeScript for compile-time safety
- Clean separation of styling logic from component logic

### 2. **`components/ui/BadButton.tsx`** - The Problem ⚠️

This is the **old, messy approach** (kept for educational purposes):

- ❌ Nested ternary operators
- ❌ Hard to read and maintain
- ❌ No type safety
- ❌ Developers bypass it and inline styles instead

**Open this file to see what we're avoiding!**

### 3. **Page Examples**

- **`app/page.tsx`** - Home page with button showcase
- **`app/dashboard/page.tsx`** - Form with loading states
- **`app/settings/page.tsx`** - Settings with danger zone buttons

All pages use the **clean Button component** consistently.

## 🧪 Try It Yourself

### Step 1: See the Clean Pattern in Action

1. Run `npm run dev`
2. Visit [http://localhost:3000](http://localhost:3000)
3. Click around - notice every button is consistent
4. Open `components/ui/Button.tsx` - see how clean it is
5. Open any page file - see how easy it is to use

### Step 2: Compare with the Bad Pattern

1. Open `components/ui/BadButton.tsx`
2. Compare it with `components/ui/Button.tsx`
3. Notice the difference in readability

### Step 3: Add Your Own Variant

Try adding a new "warning" variant to the Button:

```tsx
// In components/ui/Button.tsx

// 1. Add to the type
type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'warning'

// 2. Add to the variant map
const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
  secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-400',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
  warning: 'bg-yellow-500 text-white hover:bg-yellow-600 focus:ring-yellow-400',
}

// 3. Use it anywhere!
;<Button variant='warning'>Proceed with Caution</Button>
```

That's it! No need to touch the component logic. Just add one line to the map.

## 🎨 Customization

### Adding New Sizes

```tsx
// In components/ui/Button.tsx

type ButtonSize = 'sm' | 'md' | 'lg' | 'xl'

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'py-1 px-3 text-sm',
  md: 'py-2 px-4 text-base',
  lg: 'py-3 px-6 text-lg',
  xl: 'py-4 px-8 text-xl', // New size!
}
```

### Overriding Styles

You can still pass custom classes when needed:

```tsx
<Button variant='primary' className='w-full shadow-2xl'>
  Full Width with Extra Shadow
</Button>
```

## 🛠️ Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety and better DX
- **Tailwind CSS** - Utility-first styling
- **clsx** - Smart class name merging (< 1KB)

## 📖 Learn More

### The Pattern Explained

**Old Way (Imperative):**

```tsx
// ❌ You build the class string line by line with ternaries
const classes = `base ${variant === 'primary' ? 'bg-blue' : 'bg-gray'} ${...}`;
```

**New Way (Declarative):**

```tsx
// ✅ You declare all possibilities upfront, then look them up
const variantStyles = { primary: 'bg-blue', secondary: 'bg-gray' }
const classes = clsx('base', variantStyles[variant])
```

### Why This Matters

1. **Readability** - New developers onboard instantly
2. **Maintainability** - Change once, update everywhere
3. **Scalability** - Add 10 variants without touching component logic
4. **Type Safety** - Catch errors at compile-time, not production

## 🤝 Contributing

Found a better pattern? Have suggestions? Feel free to:

1. Fork this repository
2. Create a feature branch
3. Submit a pull request

## 🙌 Credits

Created by **Franklin Mayoyo** - Full-Stack Web Developer.

## Follow for more practical patterns that matter in production

- **LinkedIn:** [franklin-mayoyo](https://www.linkedin.com/in/franklin-mayoyo/)
- **Portfolio:** [mayoyo.site](https://mayoyo.site/)
- **GitHub:** [Mayoyo25](https://github.com/mayoyo25)
- **Twitter:** [@FranklinMayoyo](https://twitter.com/FranklinMayoyo)
- **Medium:** [@franklinmayoyo](https://medium.com/@franklinmayoyo)
- **Hashnode:** [mayoyo.hashnode.dev](https://mayoyo.hashnode.dev/)
- **Dev.to:** [franklinmayoyo](https://dev.to/franklinmayoyo)

---

## 🎯 Quick Reference

### Import the Button

```tsx
import { Button } from '@/components/ui/Button'
```

### Basic Usage

```tsx
<Button variant='primary' size='md'>
  Click Me
</Button>
```

### With Loading State

```tsx
<Button variant='primary' isLoading>
  Saving...
</Button>
```

### Custom Classes

```tsx
<Button variant='danger' className='w-full'>
  Full Width
</Button>
```

---

**Happy coding! 🚀** Build better components, ship faster, sleep better.
