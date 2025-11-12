import React from "react";
import { render } from "@testing-library/react";
import App from "./App";

test("renders dynamic form app", () => {
  render(<App />);
  // Basic test to ensure App renders without crashing
  expect(true).toBe(true);
});
