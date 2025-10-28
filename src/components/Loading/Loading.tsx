import { OrbitProgress } from "react-loading-indicators";

const Loading = () => {
  return (
    <div className="sweet-loading flex justify-center items-center h-screen">
      <OrbitProgress variant="disc" color="#3c8edf" size="medium" />
    </div>
  );
};

export default Loading;
