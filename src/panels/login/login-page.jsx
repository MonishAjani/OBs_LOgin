import { FileText } from "lucide-react";
import { LoginForm } from "../../components/Forms/login-form";
import { useEffect, useState } from "react";
 
export default function LoginPage() {
  // State to track if the video is loaded
  const [videoLoaded, setVideoLoaded] = useState(false);
 
  // Handle video load event
  const handleVideoLoaded = () => {
    setVideoLoaded(true);
  };
 
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      {/* Video Background */}
      {/* <video
        className="absolute top-0 left-0 min-h-screen min-w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        onLoadedData={handleVideoLoaded}
      >
        <source src="/videos/background.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
 
      {/* Overlay to make the content more visible */}
      {/* <div className="absolute top-0 left-0 h-full w-full bg-black/30"></div> */}
      {/* Neutrino Logo at top left corner */}
      <div className="absolute top-10 left-10 z-10 w-40">
        {/* <img
          src="/neutrinologo.png"
          alt="Neutrino Logo"
          className="w-full h-auto"
        /> */}
      </div>
 
 
      {/* Content */}
      <div className="relative z-10 flex w-full px-4 sm:px-0 sm:max-w-md md:max-w-lg lg:max-w-xl flex-col items-center">
        <LoginForm />
      </div>
    </div>
  );
}
