import { Box } from "@chakra-ui/react";
import Navbar from "../compoents/Navbar"
import { Outlet } from "react-router";

const MainLayout = () => {
  return (
    <Box w={"100vw"} 
        minH="100vh"
        bgGradient="linear(to-r, #10263b, #101a29, #051208f0 )"
        p="4"
        display={"flex"}
        flexDir={"column"}
        justifyContent={"center"}
        alignItems="center"
        >
        <Box pos={"fixed"} top={"0"} left={"0"} w={"100vw"} color={"white"}>
           <Navbar/>
        </Box>
      
      {/* navbar: */}
      <Outlet />
    </Box>
  );
};

export default MainLayout;
