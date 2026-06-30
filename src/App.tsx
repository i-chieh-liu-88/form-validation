import { useState, useEffect, type BaseSyntheticEvent } from "react";

import "./App.css";

const initialFormValues = {
  username: "",
  email: "",
};

function App() {
  const [formValues, setFormValues] = useState(initialFormValues);
  const [isDisabled, setIsDisabled] = useState(true);

  return (
    <>
      <h1>Hello Form</h1>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <form
          style={{
            maxWidth: "18.75rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
          action=""
          onSubmit={onSubmitHandler}
        ></form>
      </div>
    </>
  );
}

export default App;
