import { useState } from "react";

const ErrorProneComponent: React.FC = () => {
  const [crash, setCrash] = useState(false);

  if (crash) {
    throw new Error("This is a test error!");
  }

  return <button onClick={() => setCrash(true)}>Trigger Error</button>;
};

export default ErrorProneComponent;
