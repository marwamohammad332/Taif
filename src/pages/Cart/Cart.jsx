import { Box, Button, Container, Typography } from "@mui/material";
import Nav from "../../component/cartComponanent/Nav";
import HeaderBar from "../../component/cartComponanent/HeaderBar";
import CartLayout from "../../component/cartComponanent/CartLayout";


export default function Cart() {
  return (
    <>
    <Container sx={{
      display:'flex',
      flexDirection:'column',
      gap:3,py:4
    }}> 
    <Nav />
    <HeaderBar />
    <CartLayout />
    </Container>
    
    </>
  )
}
