import { Scissors, Sparkles } from 'lucide-react';
import React, { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@clerk/clerk-react';
import toast from 'react-hot-toast';
axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const RemoveObject = () => {
  const [input, setInput] = useState("");
  const [Object, setObject] = useState("");
  const [loading, setLoading] = useState(false);
    const [content, setContent] = useState("");
  
    const { getToken } = useAuth();
  
    const onSubmitHandler = async (e) => {
      e.preventDefault();
      // background removal logic goes here
      try {
        setLoading(true);
        if(Object.split(' ').length>1){
          return toast('Plese Enter only one Object name')
        }
     const formData=new FormData()
     formData.append('image',input)
     formData.append('object',Object)


    const { data } = await axios.post(
        "/api/ai/remove-image-object",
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
      setLoading(false)
        
      } catch (error) {
        toast(error.msg)
        
      }
    };
  return (
    <div className="h-full overflow-y-auto p-6 flex items-start flex-wrap gap-6 text-slate-700">
      {/* Left Column: Form */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-lg p-6 bg-white rounded-2xl shadow-md border border-gray-100"
      >
        <div className="flex items-center gap-2 mb-5">
          <Sparkles className="w-6 h-6 text-[#4A7AFF]" />
          <h1 className="text-lg font-semibold">Object Removal</h1>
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
         <p className='mt-6 text-sm font-medium'>Describe Object to remove</p>
         <textarea
          onChange={(e) => setObject(e.target.value)}
          value={Object}
          rows={4}
          className="w-full p-2 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300"
          placeholder="e.g .,watch or spoon ,Only single object name"
          required
        />

        
        <button
        disabled={loading}
          type="submit"
          className="w-full flex justify-center items-center gap-2 
          bg-gradient-to-r from-[#417DF6] to-[#8E37EB] text-white px-4 py-2 mt-6 
          text-sm font-medium rounded-lg shadow hover:opacity-90 transition cursor-pointer"
        >
          {loading?(
             <span className="w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin"></span>
          ):(
            <Scissors className="w-5 h-5" />
          )}
          
          Remove Object
        </button>
      </form>

      {/* Right Column: Processed Image */}
      <div className="w-full max-w-lg p-6 bg-white rounded-2xl shadow-md border border-gray-100 min-h-[24rem] flex flex-col">
        <div className="flex items-center gap-2 mb-5">
          <Scissors className="w-6 h-6 text-[#4A7AFF]" />
          <h1 className="text-lg font-semibold">Processed Image</h1>
        </div>

        {!content ?(<div className="flex-1 flex justify-center items-center">
          <div className="w-full h-full border-2 border-dashed border-gray-300 rounded-xl flex flex-col justify-center items-center text-sm gap-4 text-gray-400 text-center">
            <Scissors className="w-9 h-9" />
            <p>Upload an image and click <strong>“Remove Object”</strong> to get started.</p>
          </div>
        </div>):(
          <img src={content} alt="image" className='mt-3 w-full h-full' />
        )}

        
      </div>
    </div>
  )
}

export default RemoveObject