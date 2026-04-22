import { useState, useEffect } from "react";

const Greeting = () => {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const updateGreeting = () => {
      const hour = new Date().getHours();
      setGreeting(
        hour < 12 ? "Good Morning!" : hour < 18 ? "Good Afternoon!" : "Good Evening!"
      );
    };

    updateGreeting();
  }, []);

  return <h1 className="text-3xl font-bold text-center">{greeting}</h1>;
};

export default Greeting;
