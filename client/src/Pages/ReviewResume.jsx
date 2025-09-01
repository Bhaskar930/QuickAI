import { FileText, Sparkles } from "lucide-react";
import React, { useState } from "react";
import axios from "axios";
import Markdown from "react-markdown";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";
axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;
const ReviewResume = () => {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");

  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    // background removal logic goes here
    try {
      setLoading(true);
      
      const formData = new FormData();
      formData.append("resume", input);
      

      const { data } = await axios.post(
        "/api/ai/resume-review",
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
        toast.error(data.msg);
      }
    } catch (error) {
      toast.error(error.msg);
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
          <Sparkles className="w-6 h-6 text-[#00DA83]" />
          <h1 className="text-lg font-semibold">Resume Review</h1>
        </div>

        <label className="block text-sm font-medium text-gray-700 mb-2">
          Upload Resume
        </label>
        <input
          onChange={(e) => setInput(e.target.files[0])}
          accept="application/pdf"
          type="file"
          className="w-full p-2 px-3 text-sm rounded-lg border border-gray-300 text-gray-600 focus:ring-2 focus:ring-[#FF4938] outline-none"
          required
        />

        <p className="text-xs text-gray-500 mt-2">Supports PDF resume only</p>

        <button
        disabled={loading}
          type="submit"
          className="w-full flex justify-center items-center gap-2 
          bg-gradient-to-r from-[#00DA83] to-[#009BB3] text-white px-4 py-2 mt-6 
          text-sm font-medium rounded-lg shadow hover:opacity-90 transition cursor-pointer"
        >
          {loading?(
             <span className="w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin"></span>
          ):(
            <FileText className="w-5 h-5" />

          )}
          
          Review Resume
        </button>
      </form>

      {/* Right Column: Processed Image */}
      <div className="w-full max-w-lg p-6 bg-white rounded-2xl shadow-md border border-gray-100 min-h-[24rem] flex flex-col max-h-[600px]">
        <div className="flex items-center gap-2 mb-5">
          <FileText className="w-6 h-6 text-[#00DA83]" />
          <h1 className="text-lg font-semibold">Analysis Results</h1>
        </div>
        {!content?(
          <div className="flex-1 flex justify-center items-center">
          <div className="w-full h-full border-2 border-dashed border-gray-300 rounded-xl flex flex-col justify-center items-center text-sm gap-4 text-gray-400 text-center">
            <FileText className="w-9 h-9" />
            <p>
              Upload an image and click <strong>“Review Resume”</strong> to get
              started.
            </p>
          </div>
        </div>

        ):(
          <div className="mt-3 h-full overflow-y-scroll text-sm text-slate-600">
               <div className="reset-tw">
                <Markdown>
                  {content}

                </Markdown>
               </div>
          </div>
        )}

        
      </div>
    </div>
  );
};

export default ReviewResume;
