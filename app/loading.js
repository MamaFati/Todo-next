"use client";
import CircleLoader from "react-spinners/CircleLoader";

const override = {
  display: "block",
  margin: "100px auto",
  item: "center"
};
const LoadingPage = () => {
  return (
    <CircleLoader
      color="#3b82f6"
      cssOverride={{ override }}
      size={150}
      aria-label="Loading Spinner"
      data-testid="loader"
    />
  );
};

export default LoadingPage;
