// "use client";

// import React, { useState, ChangeEvent, FormEvent } from "react";

// interface FormData {
//   name: string;
//   firstName: string;
//   lastName: string;
//   email: string;
//   password: string;
//   confirmPassword: string;
// }

// interface FormErrors {
//   name?: string;
//   email?: string;
//   password?: string;
//   confirmPassword?: string;
// }

// export default function ControlledExample() {

//   const [formData, setFormData] = useState<FormData>({
//     name: "",
//     firstName: "",
//     lastName: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [errors, setErrors] = useState<FormErrors>({});
//   const[loading,setLoading]=useState<boolean>(false);
//   const[apiError,setApiError]=useState<string|null>(null);
//   const[success,setSuccess]=useState<boolean>(false);

//   const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const validate = (): FormErrors => {
//     const newErrors: FormErrors = {};
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!formData.name.trim()) {
//       newErrors.name = "Name is required";
//     }

//     if (!emailRegex.test(formData.email)) {
//       newErrors.email = "Invalid email address";
//     }

//     if (formData.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters";
//     }

//     if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = "Passwords do not match";
//     }

//     return newErrors;
//   };

//   const handleSubmit = async(e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setSuccess(false);
//     const validateErrors = validate();

//     if (Object.keys(validateErrors).length > 0) {
//       setErrors(validateErrors);
//       return;
//     }
//     try{
//       setLoading(true);
//       setApiError(null);

//       const response= await fetch(
//         "https://jsonplaceholder.typicode.com/posts",
//         {
//           method:"POST",
//           headers:{
//             "Content-Type":"application/json"
//           },
//           body:JSON.stringify(formData)
//         }
//       );
//      if(!response.ok){
//       throw new Error("Failed to login");
//      }
//      const data = await response.json();
//      console.log("success :",data);
//      setSuccess(true);
//     }catch(error){
//       if(error instanceof Error){
//         setApiError(error.message);
//       }
//     }finally{
//       setLoading(false);
//     }
//     alert("submitted");
//   };
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-8 rounded-lg shadow-md w-96"
//       >
//         <input
//           type="text"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           placeholder="Enter Name"
//           className="border p-2 text-blue-500 rounded mb-1 w-full"
//         />
//         {errors.name && <p className="text-red-500 text-sm mb-3">{errors.name}</p>}

//         <input
//           type="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//           placeholder="enter Email"
//           className={`border p-2 text-blue-500 rounded mb-1 w-full" ${
//           errors.email?"border-red-500":"border-blue-500"
//           }`}
//         />
//         {errors.email && ( <p className="text-red-500 text-sm mb-2">{errors.email}</p>
//       )}

//         <input
//           type="password"
//           name="password"
//           value={formData.password}
//           onChange={handleChange}
//           placeholder="Password"
//           className="border p-2 text-blue-500 rounded mb-1 w-full"
//         />
//         {errors.password && <p className="text-red-500 text-sm mb-3">{errors.password}</p>}

//         <input
//           type="password"
//           name="confirmPassword"
//           value={formData.confirmPassword}
//           onChange={handleChange}
//           placeholder="Confirm Password"
//           className="border p-2 text-blue-500 rounded mb-1 w-full"
//         />
//         {errors.confirmPassword && (
//           <p className="text-red-500 text-sm mb-3">{errors.confirmPassword}</p>
//         )}
//         {
//           apiError &&(
//             <p className="text-red-600 text-sm mb-2 text-center">{apiError}</p>
//           )
//         }
//         {success && (
//           <p className="text-green-600 text-sm mb-2 text-center">
//             Login successful!
//           </p>
//         )}
//         <button
//           type="submit"
//           className="bg-blue-500 text-white p-2 rounded w-full"
//         >
//           Submit
//         </button>

//       </form>
//     </div>
//   );
// }

// "use client";

// import { useForm } from "react-hook-form";

// interface LoginFormInputs {
//   email: string;
//   password: string;
// }

// export default function Home() {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//   } = useForm<LoginFormInputs>();

//   const onSubmit = async (data: LoginFormInputs) => {
//     console.log("form data:", data);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <form
//         onSubmit={handleSubmit(onSubmit)}
//         className="bg-white p-6 rounded shadow-md w-96"
//       >
//         <h2 className="text-2xl text-black font-bold mb-4 text-center">Login</h2>

//         {/* Email */}
//         <input
//           type="email"
//           placeholder="Enter email"
//           className="w-full p-2 border rounded mb-2 text-black"
//           {...register("email", {
//             required: "Email is required",
//             pattern: {
//               value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//               message: "Invalid email address",
//             },
//           })}
//         />
//         {errors.email && (
//           <p className="text-red-500 text-sm mb-2">
//             {errors.email.message}
//           </p>
//         )}

//         {/* Password */}
//         <input
//           type="password"
//           placeholder="Enter password"
//           className="w-full p-2 border rounded mb-2 text-black"
//           {...register("password", {
//             required: "Password is required",
//             minLength: {
//               value: 6,
//               message: "Password must be at least 6 characters",
//             },
//           })}
//         />
//         {errors.password && (
//           <p className="text-red-500 text-sm mb-2">
//             {errors.password.message}
//           </p>
//         )}

//         <button
//           type="submit"
//           disabled={isSubmitting}
//           className="w-full bg-blue-500 text-black p-2 rounded mt-2"
//         >
//           {isSubmitting ? "Logging in..." : "Login"}
//         </button>
//       </form>
//     </div>
//   );
// }



"use client";
import {useEffect,useState } from 'react';
interface User{
  id:number;
  name:string;
  email:string;
}
export default function UserPage(){
    const [users, setUsers] = useState<User[]>([]);
  const[loading,setLoading]=useState<boolean>(true);
  const[error,setError]=useState<string|null>(null);
  useEffect(()=>{
    const fetchUsers=async ()=>{
      try{
      setLoading(true);
      setError(null);

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      if(!response.ok){
      throw new Error("Failed to login");
     }
     const data:User[]= await response.json();
     setUsers(data);
    }catch(err){
      if(err instanceof Error){
        setError(err.message);
      }
    }finally{
      setLoading(false);
    }
  };
  fetchUsers();
},[]);

if(loading){
  return(
    <div className="min-h-screen flex items-center justify-center ">
    <p className="text-lg font-semibold">loading users...</p></div>
  );
}
if(error){
  return(
    <div className="min-h-screen flex items-center justify-center ">
    <p className="text-red-600 font-semibold">{error}</p></div>
  );
}
if(users.length===0){
      return(
        <div className="min-h-screen flex items-center justify-center">
          <p>no users found.</p>
        </div>
      )
    }

    return(
      <div className="min-h-screen bg-pink-100 p-8">
        <h2 className="text-2xl text-red-700 font-bold mb-6 text-center">
          USER LIST
        </h2>

        <div className="grid gap-4 max-w-3xl mx-auto">
          {users.map((user)=>(
            <div key={user.id}
            className="bg-white p-4 rounded shadow">
              <h3 className="font-semibold text-pink-700">{user.name}</h3>
              <p className="text-sm text-black">
                {user.email}
                
              </p>
               {/* <p className="text-sm text-black">
                {user.phone}
              </p>
              <p className="text-sm text-black">
                {user.address.city}
              </p> */}
              </div>

          ))}
        </div>
      </div>
    ) 
   }