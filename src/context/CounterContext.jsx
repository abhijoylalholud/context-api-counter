import { createContext, useState } from "react";

// 1️⃣ Create Context
export const CounterContext = createContext(null);

// 2️⃣ Provider Component
const CounterProvider = ({ children }) => {
    const [count, setCount] = useState(0);

    // 3️⃣ Actions
    const increment = () => setCount(prev => prev + 1);
    const decrement = () => setCount(prev => prev - 1);
    const reset = () => setCount(0); // optional

    // 4️⃣ Value exposed to consumers
    const value = {
        count,
        increment,
        decrement,
        reset
    };

    return (
        <CounterContext.Provider value={value}>
            {children}
        </CounterContext.Provider>
    );
};

export default CounterProvider;