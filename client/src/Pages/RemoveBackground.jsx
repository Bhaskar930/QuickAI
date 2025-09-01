import { useAuth } from "@clerk/clerk-react";
import { Eraser, Sparkles } from "lucide-react";
import React, { useState } from "react";
import axios from "axios"
import toast from "react-hot-toast";
axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;


const RemoveBackground = () => {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
    const [content, setContent] = useState("");
  
    const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    // background removal logic goes here
    try {
     setLoading(true);
     const formData=new FormData()
     formData.append('image',input)
    const { data } = await axios.post(
        "/api/ai/remove-image-background",
        formData,
        {
          headers: {
            Authorization: `Bearer ${await getToken()}`,
          },
        }
      );

      if (data.success) {
        // Ensure it's a string
        setContent(data.content);
      } else {
        toast.error(data.msg || "Failed to generate title");
      }
      
    } catch (error) {
      toast.error(error.msg )
    }
    setLoading(false);
  };

  return (
    <div className="h-full overflow-y-auto p-6 flex items-start flex-wrap gap-6 text-slate-700">
      {/* Left Column: Form */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-lg p-6 bg-white rounded-2xl shadow-md border border-gray-100"
      >
        <div className="flex items-center gap-2 mb-5">
          <Sparkles className="w-6 h-6 text-[#FF4938]" />
          <h1 className="text-lg font-semibold">Background Removal</h1>
        </div>

        <label className="block text-sm font-medium text-gray-700 mb-2">
          Upload Image
        </label>
        <input
          onChange={(e) => setInput(e.target.files[0])}
          accept="image/*"
          type="file"
          className="w-full p-2 px-3 text-sm rounded-lg border border-gray-300 text-gray-600 focus:ring-2 focus:ring-[#FF4938] outline-none"
          required
        />

        <p className="text-xs text-gray-500 mt-2">
          Supports JPG, PNG and other image formats
        </p>

        <button
        disabled={loading}
          type="submit"
          className="w-full flex justify-center items-center gap-2 
          bg-gradient-to-r from-[#F6AB41] to-[#FF4938] text-white px-4 py-2 mt-6 
          text-sm font-medium rounded-lg shadow hover:opacity-90 transition cursor-pointer"
        >
          {loading?(
            <span className="w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin"></span>
          ):(
            <Eraser className="w-5 h-5" />
          )}
          
          Remove Background
        </button>
      </form>

      {/* Right Column: Processed Image */}
      <div className="w-full max-w-lg p-6 bg-white rounded-2xl shadow-md border border-gray-100 min-h-[24rem] flex flex-col">
        <div className="flex items-center gap-2 mb-5">
          <Eraser className="w-6 h-6 text-[#FF4938]" />
          <h1 className="text-lg font-semibold">Processed Image</h1>
        </div>
        {!content?(
           <div className="flex-1 flex justify-center items-center">
          <div className="w-full h-full border-2 border-dashed border-gray-300 rounded-xl flex flex-col justify-center items-center text-sm gap-4 text-gray-400 text-center">
            <Eraser className="w-9 h-9" />
            <p>Upload an image and click <strong>“Remove Background”</strong> to get started.</p>
          </div>
        </div>
        ):(
          <img src={content} alt="image" className="mt-3 w-full h-full"/>
        )}
       
      </div>
    </div>
  );
};

export default RemoveBackground;
