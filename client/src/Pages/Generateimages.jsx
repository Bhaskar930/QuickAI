import { Image, Sparkles } from "lucide-react";
import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";
axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Generateimages = () => {
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");

  const { getToken } = useAuth();
  console.log(getToken)

  const ImageStyles = [
    "Realistic",
    "Ghibli Style",
    "Anime Style",
    "Cartoon style",
    "Fantasy style",
    "Realistic style",
    "3D style",
    "Portrait style",
  ];

  const [selectedStyle, setSelectedStyle] = useState(ImageStyles[0]);
  const [input, setInput] = useState("");
  const [publish, setPublish] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    // TODO: API call to generate title
   try {
    setLoading(true);
    const prompt=`Generate an Image of ${input} in the style ${selectedStyle}`
    const { data } = await axios.post(
        "/api/ai/generate-image",
        { prompt,publish },
        {
          headers: {
            Authorization: `Bearer ${await getToken()}`,
          },
        }
      );

      if (data.success) {
        // Ensure it's a string
        setContent(String(data.content));
      } else {
        toast.error(data.msg || "Failed to generate title");
      }
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };
  return (
    <div className="h-full overflow-y-auto p-6 flex items-start flex-wrap gap-4 text-slate-700">
      {/* Left Column: Form */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200"
      >
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-6 text-[#00AD25]" />
          <h1 className="text-xl font-semibold">AI Image Generator</h1>
        </div>

        <p className="block text-sm font-medium text-gray-600">
          Describe Your Image
        </p>
        <textarea
          onChange={(e) => setInput(e.target.value)}
          value={input}
          rows={4}
          className="w-full p-2 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300"
          placeholder="Describe What you want to see in the image "
          required
        />

        <p className="mt-4 text-sm font-medium">Styles</p>
        <div className="flex flex-wrap gap-2 mt-2">
          {ImageStyles.map((item) => (
            <span
              key={item}
              onClick={() => setSelectedStyle(item)}
              className={`text-xs px-4 py-1 border rounded-full cursor-pointer transition ${
                selectedStyle === item
                  ? "bg-green-50 text-green-700 border-green-300"
                  : "text-gray-500 border-gray-200 hover:border-gray-400"
              }`}
            >
              {item}
            </span>
          ))}
        </div>
        <div className="my-6 flex items-center gap-2">
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              onChange={(e) => setPublish(e.target.checked)}
              checked={publish}
              className="sr-only peer"
            />
            {/* Track */}
            <div className="w-9 h-5 bg-slate-300 rounded-full peer-checked:bg-green-500 transition-colors"></div>
            {/* Knob */}
            <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform peer-checked:translate-x-4"></span>
          </label>
          <p className="text-sm">Make this image Public</p>
        </div>

        <button
        disabled={loading}
          type="submit"
          className="w-full flex justify-center items-center gap-2 
          bg-gradient-to-r from-[#00AD25] to-[#04FF50] text-white px-4 py-2 mt-6 
          text-sm rounded-lg cursor-pointer hover:opacity-90"
        >
          {loading?(
            <span className="w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin"></span>

          ):(
            <Image className="w-5" />
          )}
          
          Generate Image
        </button>
      </form>

      {/* Right Column: Generated Titles */}
      <div className="w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-[24rem]">
        <div className="flex items-center gap-3 mb-4">
          <Image className="w-5 h-5 text-[#00AD25]" />
          <h1 className="text-xl font-semibold">Generated Image</h1>
        </div>
        {
          !content?(
            <div className="flex-1 flex justify-center items-center">
          <div className="text-sm flex flex-col items-center gap-5 text-gray-400 text-center">
            <Image className="w-9 h-9" />
            <p>Enter a topic and click "Generate Image" to get started.</p>
          </div>
        </div>

          ):(
            <div className="mt-3 h-full ">
              <img src={content} alt="image" className="w-full h-full" />
            </div>
          )
        }

        
      </div>
    </div>
  );
};

export default Generateimages;
