// import {
//   Box,
//   Button,
//   FormControl,
//   FormErrorMessage,
//   FormLabel,
//   Heading,
//   Input,
//   VStack,
// } from "@chakra-ui/react";
// import { useForm } from "react-hook-form";
// import { useNavigate } from "react-router";
// import { useLogin } from "../services/auth/Auth.js";
// import { useAuthStore } from "../store/authStore.js";

// const Login = () => {
//   const { setTokens } = useAuthStore();
//   const { mutateAsync: login } = useLogin();

//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//   } = useForm({
//     defaultValues: {
//       email: "",
//       password: "",
//     },
//   });
//   const navigate = useNavigate();
//   const onSubmit = async (data) => {
//     try {
//       const response = await login(data);
//       const { accessToke, refreshToken } = response.data;
//       setTokens({ accessToke, refreshToken });
//       navigate("/product");
//     } catch (error) {
//       console.log("login failed: ", error);
//     }
//     console.log(data);
//   };

//   return (
//     <Box
//       w={{ base: "90%", md: "400px" }}
//       mt={"10"}
//       p={8}
//       borderRadius={"lg"}
//       boxShadow={"5px 10px 50px 2px #0003"}
//       color={"white"}
//       border={"1px"}
//       borderColor={"gray.800"}
//     >
//       <Heading mb={6} size={"lg"} textAlign={"center"}>
//         Login
//       </Heading>
//       <form onSubmit={handleSubmit(onSubmit)}>
//         <VStack>
//           <FormControl isInvalid={errors?.email}>
//             <FormLabel> Email </FormLabel>
//             <Input
//               autoComplete="true"
//               type="email"
//               placeholder="Enter email"
//               borderColor={"gray.200"}
//               {...register("email", { required: "email is required" })}
//             />
//             <FormErrorMessage>{errors?.email?.message}</FormErrorMessage>
//           </FormControl>

//           <FormControl isInvalid={errors?.password}>
//             <FormLabel>Password</FormLabel>
//             <Input
//               autoComplete="true"
//               type="password"
//               placeholder="Enter password"
//               borderColor={"gray.300"}
//               {...register("password", { required: "password is required" })}
//             />
//             <FormErrorMessage>{errors?.password?.message}</FormErrorMessage>
//           </FormControl>

//           <Button
//             m={4}
//             colorScheme="cyan"
//             width={"full"}
//             type="submit"
//             color="black"
//           >
//             Login
//           </Button>
//           <Button
//             mb={4}
//             variant={"outline"}
//             colorScheme="cyan"
//             width="full"
//             onClick={() => navigate("/register")}
//           >
//             Create an acount
//           </Button>
//         </VStack>
//       </form>
//     </Box>
//   );
// };

// export default Login;












// github link:

import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaGithub } from "react-icons/fa";

import {
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useLogin } from "../services/auth/Auth";
import { useAuthStore } from "../store/authStore";
// import { auth } from "../services/auth/firebaseConfig.js";
// import {
//   FacebookAuthProvider,
//   GithubAuthProvider,
//   GoogleAuthProvider,
//   signInWithPopup,
// } from "firebase/auth";

const Login = () => {
  const { setTokens } = useAuthStore();

  const { mutateAsync: login } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    console.log("formdata: ", data);
    try {
      const response = await login(data);
      const { accessToken, refreshToken } = response.data;
      const userRole = response.data.user.role;
      setTokens({
        accessToken,
        refreshToken,
        userRole,
      });

      navigate("/product");
    } catch (error) {
      console.error("Login failed: ", error);
    }
  };
  
  // login with Google:
  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("google logged in user:", result.user);
      const { accessToken, refreshToken } = result.user.stsTokenManager;
      setTokens({
        accessToken,
        refreshToken,
        userRole: "USER",
      });
      navigate("/product");
    } catch (error) {
      console.error(error);
    }
  };

  // login with github:
  const signInWithGithub = async () => {
    const provider = new GithubAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("github logged in user:", result.user);
      const { accessToken, refreshToken } = result.user.stsTokenManager;
      setTokens({
        accessToken,
        refreshToken,
        userRole: "USER",
      });
      navigate("/product");
    } catch (error) {
      console.error(error);
    }
  };

  // login with faceboook
  const signInWithFacebook = async () => {
    const provider = new FacebookAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("fb logged in user:", result.user);
      const { accessToken, refreshToken } = result.user.stsTokenManager;
      setTokens({
        accessToken,
        refreshToken,
        userRole: "USER",
      });
      navigate("/product");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Box
      w={{ base: "90%", md: "400px" }}
      mt={10}
      p={8}
      borderRadius="lg"
      boxShadow="5px 10px 50px 2px #0003"
      color="white"
      border={"1px"}
      borderColor={"gray.800"}
    >
      <Heading size={"lg"} mb={6} textAlign="center">
        Login
      </Heading>
      <form onSubmit={handleSubmit(onSubmit)}>
        <VStack spacing={4}>
          <FormControl isInvalid={errors.email}>
            <FormLabel>Email</FormLabel>
            <Input
              borderColor={"gray.300"}
              autoComplete="true"
              type="email"
              placeholder="Enter email"
              {...register("email", {
                required: "Email is required",
              })}
            />
            <FormErrorMessage>{errors?.email?.message}</FormErrorMessage>
          </FormControl>
          <FormControl isInvalid={errors.password}>
            <FormLabel>Password</FormLabel>
            <Input
              borderColor={"gray.300"}
              autoComplete="true"
              type="password"
              placeholder="Enter password"
              {...register("password", {
                required: "Password is required",
              })}
            />
            <FormErrorMessage>{errors?.password?.message}</FormErrorMessage>
          </FormControl>
          <Button
            colorScheme="cyan"
            width={"full"}
            type="submit"
            color={"black"}
          >
            Login
          </Button>
          <Button
            variant={"outline"}
            colorScheme="cyan"
            width={"full"}
            onClick={() => navigate("/register")}
          >
            Create an account
          </Button>
          <Button width={"full"} onClick={signInWithGoogle}>
            <Text me={5}>Sign in With Google</Text>
            <FcGoogle size={24} />
          </Button>
          <Button width={"full"} onClick={signInWithGithub}>
            <Text me={5}>Sign in With Github</Text>
            <FaGithub size={24} />
          </Button>
          <Button width={"full"} onClick={signInWithFacebook}>
            <Text me={5}>Sign in With Facebook</Text>
            <FaFacebook color="blue" size={24} />
          </Button>
        </VStack>
      </form>
    </Box>
  );
};

export default Login;