// import React from "react";
// import { useForm } from "react-hook-form"; //

// const Notes = () => {
//   function RegistrationForm() {
//     // Destructure register, handleSubmit, and errors
//     const {
//       register,
//       handleSubmit,
//       formState: { errors },
//     } = useForm();

//     // Function to handle form data on success
//     const onSubmit = (data) => console.log(data);

//     return (
//       <form onSubmit={handleSubmit(onSubmit)}>
//         <input
//           {...register("username", { required: true })}
//           placeholder="Username"
//         />
//         {errors.username && <p>Username is required</p>} {/* */}
//         <button type="submit">Submit</button>
//       </form>
//     );
//   }

//   return <div></div>;
// };

// export default Notes;

  import {useForm} from 'react-hook-form';
/**
 
  CONST {ONE, TWO, THREE: {error, isSubmitting}} = useForm({
           
 *                      defaultValues: {
 *                        firstName: "Hamid"  
 *                        lastNmae: "Yousif",
 *                        email: "hamid422@exam.com",
 *                        address: "Sudan, Khartoom",
 *                        phone: "02983325773",
 *                        job: "Full-Stack developer",
 *                        company: "SkillSigmatic",   
 *                        }
 *                    })
 */


  
    
    // const {register, handleSubmit, formState: {error, isSubmitting}} = useForm({
    //                  defaultValues:{
    //                      one: "1",
    //                      two: "2",
    //                      three: "3",
    //                      four: "4",
    //                      five: "5",
    //                     six: "6",
    //                     }
    //                   })
  




  function exercise(){
    return (
      <>
        <form>
          <label>First Name:</label>
          <input type="text" placeholder='Enter your first name' {...resgister("firstname")} />
          
          <label>Last Name:</label>
          <input type="text" placeholder='Enter your last name'{...resgister("lastname")} />
          
          <label> Email:</label>
          <input type="text" placeholder='Enter your email'{...register("email")} />
          
          <label>Password:</label>
          <input type="password" placeholder='Enter your password'{...register("password")} />
          
          <label>Address:</label>
          <input type="text" placeholder='Enter your address'{...register("address")}/>
          
        </form>
      </>
    )
  }





// excerse: 
  const { register, handleSubmit,  formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      username: "",
      role: "USER",
    },
  }) = useForm()



  /// register:
  const registe = {eamil: "", password: "", usename: "", role:""}
  
  // handleSubmit: 
  const handleSubmi = {email:"", paassword: "", username: "", role: ""}

  // formState:
  const formState = {errors, isSubmitting, registe, handleSubmi} = useForm()
  













  /// excercise in mastering the zustand library:
import { create } from 'zustand';

  // first, we create the store:

  const useBear = create((set)=> ({
    // bears: 0,
    // increasePopulation: set((state) => ({bears: state.bears + 1})),
    // removeAllBears: set({bears: 0}),
    // updateBear: set(),
  
    bears: 0,
    increasePopulation: () => set((state) => ({bears: state.bears + 1})),
    removeAllBears: ()=> set({bears: 0}),
    updateBears: (newBears) => set({bears: newBears}),


  }))

  // todo store part practice: 
  const useTodo = create((set)=> ({
    todo: [],
    createTodo: ()=> set((state) => ({todo: state.todo})),
    getTodo: () => set((state) => ({todo: state.todo})),
    removeTodo: () => set({todo: []})
  }))











